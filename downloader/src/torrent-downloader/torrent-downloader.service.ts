import { Injectable } from '@nestjs/common';
import CreateTorrent from 'torrent-stream';
import fs from 'fs-extra';
import path from 'path';
import { isMp4File } from 'src/utils/is-mp4-file';
import { BASE_DOWNLOAD_FOLDER } from 'src/constants/general';
import { encode } from '../../node_modules/magnet-uri';
import { isSrtFile } from 'src/utils/is-srt-file';
import { isVttFile } from 'src/utils/is-vtt-file';
import srtToVtt from 'srt-to-vtt';
import { ProgressService } from 'src/progress/progress.service';

const TEMP_BASE_LOCATION = path.join(process.cwd(), 'temp');

@Injectable()
export class TorrentDownloaderService {
  constructor(private readonly ProgressService: ProgressService) {}

  download(hash: string, filePath: string, loadingId: string) {
    const torrentLink = encode({ xt: `urn:btih:${hash}` });

    const fileName = path.basename(filePath);

    const tempFolderPath = path.join(TEMP_BASE_LOCATION, btoa(loadingId));
    const tempFullPath = path.join(tempFolderPath, fileName);
    const tempFullSubsPath = path.join(tempFolderPath, 'eng.vtt');

    const resultFolderPath = path.join(BASE_DOWNLOAD_FOLDER, filePath.replace(fileName, ''));

    const stream = CreateTorrent(torrentLink, { path: './temp' });

    let pieces: number;
    let piecesLoaded: number;

    stream.on('ready', () => {
      stream.files.forEach((file) => {
        const stream = file.createReadStream();

        const mp4File = isMp4File(file.name);
        const vttFile = isVttFile(file.name);
        const srtFile = isSrtFile(file.name);

        if (!mp4File && !vttFile && !srtFile) return;

        fs.ensureDirSync(tempFolderPath);

        if (mp4File) {
          stream.pipe(fs.createWriteStream(tempFullPath));
        } else if (vttFile) {
          stream.pipe(fs.createWriteStream(tempFullSubsPath));
        } else if (srtFile) {
          stream.pipe(srtToVtt()).pipe(fs.createWriteStream(tempFullSubsPath));
        }
      });
    });

    stream.on('download', async () => {
      piecesLoaded += 1;

      this.ProgressService.updateProgress(loadingId, Math.round((piecesLoaded / pieces) * 100));

      if (piecesLoaded === pieces) {
        await fs.copy(tempFolderPath, resultFolderPath, { overwrite: true }).catch(() => fs.remove(tempFolderPath));
        fs.remove(tempFolderPath);

        this.ProgressService.finishDownloading(loadingId);
      }
    });

    stream.on('torrent', (metadata: any) => {
      pieces = metadata.pieces.length;
      piecesLoaded = 0;
    });
  }
}
