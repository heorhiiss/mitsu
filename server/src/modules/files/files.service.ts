import { Injectable } from '@nestjs/common';
import fs from 'fs-extra';
import path from 'path';

// TODO: Add some cron job that would call detect each 30 min or so

// Maybe realy use events. Make some store in server that stores data of downloaded files and add new data when downloaded event goes in.

const FOLDER_PREFIX = 'downloads';
const systemPrefix = path.join(process.cwd(), FOLDER_PREFIX);

const SERVER_STATIC_PREFIX = 'http://192.168.0.10:3000/static/';

interface Subtitle {
  lang: string;
  url: string;
}

interface Media {
  id: string;
  episodeId: string;
  source: string;
  url: string;
  subtitles: Subtitle[];
}

@Injectable()
export class FilesService {
  data: MediaFolder[];

  // detect() {
  //   const folders = recursivelyGetContent();

  //   const mediaFiles = scanDirectory(systemPrefix).then((files) => files.map((file) => file.split('\\')));

  //   this.data = folders;

  //   return folders;
  // }

  removeMedia(id: string) {
    if (fs.existsSync(path.join(systemPrefix, id))) {
      fs.rmSync(path.join(systemPrefix, id), { recursive: true, force: true });
    }
  }

  // getMediaFiles(mediaId: number) {
  //   const id = mediaId.toString();

  //   if (!fs.existsSync(path.join(systemPrefix, id))) return null;

  //   const folder = recursivelyGetContent(id);

  //   return folder.map((item) => ({
  //     episode: item.path.split('\\').reverse()[0],
  //     sources: item.content
  //       .filter((item) => item.content.length)
  //       .map((item) => ({
  //         url:
  //           'http://192.168.0.10:3000/static/' +
  //           item.content.find((file) => file.name.endsWith('.mp4'))!.path.replaceAll('\\', '/'),
  //         provider: item.path.split('\\').reverse()[0],
  //         subtitles: item.content
  //           .filter((sub) => sub.name.endsWith('.vtt'))
  //           .map((sub) => ({
  //             lang: sub.path.split('\\').reverse()[0].replace('.vtt', ''),
  //             url: 'http://192.168.0.10:3000/static/' + sub.path.replaceAll('\\', '/'),
  //           })),
  //       })),
  //   }));
  // }

  async scanMedia(): Promise<Media[]> {
    const medias: Media[] = [];
    const baseDir = systemPrefix;

    const ids = await fs.readdir(baseDir);

    for (const id of ids) {
      const idPath = path.join(baseDir, id);
      if (!(await fs.stat(idPath)).isDirectory()) continue;

      const episodes = await fs.readdir(idPath);

      for (const episodeId of episodes) {
        const episodePath = path.join(idPath, episodeId);
        if (!(await fs.stat(episodePath)).isDirectory()) continue;

        const sources = await fs.readdir(episodePath);

        for (const source of sources) {
          const sourcePath = path.join(episodePath, source);
          if (!(await fs.stat(sourcePath)).isDirectory()) continue;

          const files = await fs.readdir(sourcePath);

          // find mp4 file (always named source.mp4)
          const videoFile = new URL(
            path
              .relative(
                baseDir,
                path.join(
                  sourcePath,
                  files.find((f) => f.endsWith('.mp4')),
                ),
              )
              ?.replaceAll('\\', '/'),
            SERVER_STATIC_PREFIX,
          ).href;

          if (!videoFile) continue;

          // collect subtitles
          const subtitles: Subtitle[] = files
            .filter((f) => f.endsWith('.vtt'))
            .map((f) => {
              const lang = path.basename(f, '.vtt'); // eng.vtt -> eng
              const url = new URL(
                path.relative(baseDir, path.join(sourcePath, f))?.replaceAll('\\', '/'),
                SERVER_STATIC_PREFIX,
              ).href;

              return { lang, url };
            });

          medias.push({
            id,
            episodeId,
            source,
            url: videoFile,
            subtitles,
          });
        }
      }
    }

    return medias;
  }
}

type FileSystemItem = Folder | File;

interface Folder<T extends FileSystemItem = FileSystemItem> {
  path: string;
  type: 'FOLDER' | 'FILE';
  content: T[];
}

interface File {
  path: string;
  type: 'FOLDER' | 'FILE';
  name: string;
}

type EpisodeFolder = Folder<File>;

type ProviderFolder = Folder<EpisodeFolder>;

type MediaFolder = Folder<EpisodeFolder>;

function recursivelyGetContent(...pathsParts: string[]) {
  const directoryPath = pathsParts.length ? path.join(...pathsParts) : '';

  const content = getDirectoryContent(path.join(systemPrefix, directoryPath));

  const contents: FileSystemItem[] = [];

  for (let item of content) {
    const isFolder = fs.statSync(path.join(systemPrefix, directoryPath, item)).isDirectory();

    const currentItem = {
      path: path.join(directoryPath, item),
      type: isFolder ? 'FOLDER' : 'FILE',
    } as unknown as FileSystemItem;

    if (currentItem.type === 'FOLDER') {
      // @ts-ignore
      currentItem.content = recursivelyGetContent(directoryPath, item);
    } else {
      // @ts-ignore
      currentItem.name = item;
    }

    contents.push(currentItem);
  }

  return contents as unknown as MediaFolder[];
}

function getDirectoryContent(...pathsParts: string[]) {
  const directoryPath = path.join(...pathsParts);

  return fs.readdirSync(directoryPath);
}

async function scanDirectory(dir: string, baseDir: string = dir): Promise<string[]> {
  let results: string[] = [];

  const entries = await fs.readdir(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      // Recursively scan subdirectory
      const subResults = await scanDirectory(fullPath, baseDir);
      results = results.concat(subResults);
    } else {
      // Add relative path instead of absolute
      const relativePath = path.relative(baseDir, fullPath);
      results.push(relativePath);
    }
  }

  return results;
}
