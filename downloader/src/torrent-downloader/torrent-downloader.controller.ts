import { Body, Controller, Post } from '@nestjs/common';
import { TorrentDownloaderService } from './torrent-downloader.service';
import { TorrentDownloadRequestBody } from './torrent-downloader.types';
import path from 'path';

@Controller('torrent')
export class TorrentDownloaderController {
  constructor(private readonly TorrentDownloaderService: TorrentDownloaderService) {}

  @Post('download')
  async downloadAnime(@Body() body: TorrentDownloadRequestBody) {
    const loadingId = body.id;

    this.TorrentDownloaderService.download(body.hash, path.join(body.folderName, body.fileName), loadingId);
  }
}
