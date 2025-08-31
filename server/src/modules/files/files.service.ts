import { Injectable } from '@nestjs/common';
import fs from 'fs';
import path from 'path';

// TODO: Add some cron job that would call detect each 30 min or so

// Maybe realy use events. Make some store in server that stores data of downloaded files and add new data when downloaded event goes in.

const FOLDER_PREFIX = 'downloads';
const systemPrefix = path.join(process.cwd(), FOLDER_PREFIX);

@Injectable()
export class FilesService {
  data: MediaFolder[];

  constructor() {
    this.detect();
  }

  detect() {
    const folders = recursivelyGetContent();

    this.data = folders;

    return folders;
  }

  removeMedia(id: string) {
    if (fs.existsSync(path.join(systemPrefix, id))) {
      fs.rmSync(path.join(systemPrefix, id), { recursive: true, force: true });
    }
  }

  getMediaFiles(mediaId: number) {
    const id = mediaId.toString();

    if (!fs.existsSync(path.join(systemPrefix, id))) return null;

    const folder = recursivelyGetContent(id);

    return folder.map((item) => ({
      episode: item.path.split('\\').reverse()[0],
      sources: item.content
        .filter((item) => item.content.length)
        .map((item) => ({
          url:
            'http://localhost:3000/static/' +
            item.content.find((file) => file.name.endsWith('.mp4'))!.path.replaceAll('\\', '/'),
          provider: item.path.split('\\').reverse()[0],
          subtitles: item.content
            .filter((sub) => sub.name.endsWith('.vtt'))
            .map((sub) => ({
              lang: sub.path.split('\\').reverse()[0].replace('.vtt', ''),
              url: 'http://localhost:3000/static/' + sub.path.replaceAll('\\', '/'),
            })),
        })),
    }));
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
