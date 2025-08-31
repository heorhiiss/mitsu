import { Injectable } from '@nestjs/common';
import CreateTorrent from 'torrent-stream';
import fs from 'fs-extra';
import path from 'path';
import { isMp4File } from 'src/utils/is-mp4-file';
import { BASE_DOWNLOAD_FOLDER } from 'src/constants/general';
import { encode } from '../../node_modules/magnet-uri';

const TEMP_BASE_LOCATION = path.join(process.cwd(), 'temp');

@Injectable()
export class TorrentDownloaderService {
  private _progress: Record<string, number> = {};

  download(hash: string, filePath: string, loadingId: string) {
    this._progress[loadingId] = 0;

    const torrentLink = encode({ xt: `urn:btih:${hash}` });

    const fileName = path.basename(filePath);

    const tempFolderPath = path.join(TEMP_BASE_LOCATION, btoa(loadingId));
    const tempFullPath = path.join(tempFolderPath, fileName);

    const resultFullPath = path.join(BASE_DOWNLOAD_FOLDER, filePath);

    const stream = CreateTorrent(torrentLink, { path: './temp' });

    let pieces: number;
    let piecesLoaded: number;

    stream.on('ready', () => {
      stream.files.forEach((file) => {
        const stream = file.createReadStream();

        if (!isMp4File(file.name)) return;

        fs.ensureDirSync(tempFolderPath);

        stream.pipe(fs.createWriteStream(tempFullPath));
      });
    });

    stream.on('download', () => {
      piecesLoaded += 1;

      this._progress[loadingId] = Math.round((piecesLoaded / pieces) * 100);

      if (piecesLoaded === pieces) {
        fs.copySync(tempFullPath, resultFullPath, { overwrite: true });
        fs.removeSync(tempFolderPath);

        delete this._progress[loadingId];
      }
    });

    stream.on('torrent', (metadata: any) => {
      pieces = metadata.pieces.length;
      piecesLoaded = 0;
    });
  }

  getProgress() {
    return this._progress;
  }
}
