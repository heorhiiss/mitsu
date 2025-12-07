import { Injectable } from '@nestjs/common';
import { RetrieverService } from 'src/retriever/retriever.service';
import { Parser } from 'm3u8-parser';
import path from 'path';
import ffmpeg from 'fluent-ffmpeg';
import { retryWrapper } from 'src/utils/retry-wrapper';
import crypto from 'crypto';
import { BASE_DOWNLOAD_FOLDER } from 'src/constants/general';
import fs from 'fs-extra';
import { getSubtitlesLangByUrl } from 'src/utils/get-subtitles-lang-by-url';
import { franc } from 'franc';
import { ProgressService } from 'src/progress/progress.service';

const TEMP_BASE_LOCATION = path.join(process.cwd(), 'temp');

@Injectable()
export class ScrapeDownloaderService {
  constructor(
    private readonly RetrieverService: RetrieverService,
    private readonly ProgressService: ProgressService,
  ) {}

  async download(m3u8Url: string, filePath: string, loadingId: string) {
    const fileName = path.basename(filePath);

    const tempFolderPath = path.join(TEMP_BASE_LOCATION, btoa(loadingId));
    const tempFullPath = path.join(tempFolderPath, fileName);

    const resultFolderPath = path.join(BASE_DOWNLOAD_FOLDER, filePath.replace(fileName, ''));

    // 1) fetch playlist using your RetrieverService so headers/auth work
    const playlistContent = await this.RetrieverService.retrieveM3u8File(m3u8Url);
    const parser = new Parser();

    parser.push(playlistContent);
    parser.end();

    const segments = parser.manifest.segments || [];

    // 2) prepare temp dir
    const tempDir = path.join(__dirname, 'temp_segments', hashBase64(m3u8Url));
    recursiveMkdir(tempDir);

    // 3) download each .ts (using your fetchSegment which uses RetrieverService)
    const tsFiles: string[] = [];
    for (let i = 0; i < segments.length; i++) {
      const segUri = new URL(segments[i].uri, m3u8Url).href;
      const buf = await this.fetchSegment(segUri); // should return Buffer

      // Heuristic: sometimes server returns extra HTML junk before actual TS;
      // try to find the TS sync byte (0x47) at a plausible position.
      const syncOffset = findTsSyncOffset(buf);
      const cleanBuf = syncOffset > 0 ? buf.slice(syncOffset) : buf;

      const tsPath = path.join(tempDir, `segment_${i}.ts`);
      await fs.writeFile(tsPath, cleanBuf);
      tsFiles.push(tsPath);

      console.log(`Downloaded segment ${i + 1} / ${segments.length}`);

      this.ProgressService.updateProgress(loadingId, Math.round(((i + 1) / segments.length) * 100));
    }

    // 4) binary-concatenate all .ts into a single big.ts
    const fullTsPath = path.join(tempDir, 'full.ts');
    // Write sequentially to avoid too many memory allocations
    await fs.writeFile(fullTsPath, Buffer.alloc(0)); // ensure file exists
    for (const ts of tsFiles) {
      const chunk = await fs.readFile(ts);
      await fs.appendFile(fullTsPath, chunk);
    }

    // 5) Try remuxing (fast, preserves video) with aac_adtstoasc bitstream filter.
    // If that fails, fall back to re-encoding audio. If still fails, full re-encode.
    const runFfmpeg = (input: string, opts: { copyAudio: boolean; reencodeVideo?: boolean }) =>
      new Promise<void>((resolve, reject) => {
        const command = ffmpeg(input).inputOptions(['-fflags', '+genpts']);
        if (opts.reencodeVideo) {
          command.outputOptions(['-c:v', 'libx264', '-preset', 'fast', '-crf', '23', '-r', '30']);
        } else {
          command.outputOptions(['-c:v', 'copy']);
        }

        if (opts.copyAudio) {
          // try copy audio + convert ADTS->ASC if needed
          command.outputOptions(['-c:a', 'copy', '-bsf:a', 'aac_adtstoasc']);
        } else {
          // re-encode audio
          command.outputOptions(['-c:a', 'aac', '-b:a', '128k']);
        }

        fs.ensureDir(tempFolderPath);

        command
          .outputOptions(['-movflags', 'faststart', '-avoid_negative_ts', 'make_zero'])
          .on('end', () => resolve())
          .on('error', (err: Error) => reject(err))
          .save(tempFullPath);
      });

    // Attempt 1: remux video copy + audio copy (fast)
    try {
      await runFfmpeg(fullTsPath, { copyAudio: true, reencodeVideo: false });
    } catch (err1) {
      // Attempt 2: keep video, re-encode audio to AAC
      try {
        await runFfmpeg(fullTsPath, { copyAudio: false, reencodeVideo: false });
      } catch (err2) {
        // Attempt 3: full re-encode fallback (slow but most compatible)
        await runFfmpeg(fullTsPath, { copyAudio: false, reencodeVideo: true });
      }
    }

    // 6) cleanup temp files
    try {
      for (const f of tsFiles) fs.unlinkSync(f);
      fs.unlinkSync(fullTsPath);
      // await fs.rmdir(tempDir);
    } catch (e) {
      // ignore cleanup errors
    }

    await fs.copy(tempFolderPath, resultFolderPath, { overwrite: true }); //.catch(() => fs.remove(tempFolderPath));
    // await fs.remove(tempFolderPath);

    this.ProgressService.finishDownloading(loadingId);
  }

  async downloadSubtitles(urls: string[], loadingId: string) {
    const tempFolderPath = path.join(TEMP_BASE_LOCATION, btoa(loadingId));

    await fs.ensureDir(tempFolderPath);

    for (const url of urls) {
      const subtitles = await this.RetrieverService.retrieveSubtitles(url);
      const lang = franc(subtitles);

      const filePath = path.join(tempFolderPath, `${lang}.vtt`);
      await fs.writeFile(filePath, subtitles);
    }
  }

  private async fetchSegment(url: string) {
    return retryWrapper(async () => {
      const response = await this.RetrieverService.retrieveM3u8File(url, true);
      return Buffer.from(response);
    });
  }
}

function recursiveMkdir(targetPath) {
  const parts = path.resolve(targetPath).split(path.sep);
  let currentPath = parts[0] === '' ? path.sep : parts[0];
  for (let i = 1; i < parts.length; i++) {
    currentPath = path.join(currentPath, parts[i]);

    if (!fs.existsSync(currentPath)) {
      fs.mkdirSync(currentPath);
    }
  }
}

/* Helper: find plausible TS sync offset in buffer */
function findTsSyncOffset(buf: Buffer): number {
  const maxScan = Math.min(4096, buf.length);
  for (let i = 0; i < maxScan; i++) {
    if (buf[i] === 0x47) {
      // quick check: next packet should also start with 0x47 at 188 bytes
      if (i + 188 < buf.length && buf[i + 188] === 0x47) return i;
      // otherwise still accept this as fallback sync
      return i;
    }
  }
  return 0;
}

function hashBase64(link: string) {
  return crypto
    .createHash('md5')
    .update(link)
    .digest('base64')
    .replace(/[\/+=]/g, '');
}
