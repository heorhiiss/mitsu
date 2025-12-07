import { Body, Controller, Post } from '@nestjs/common';
import { TorrentDownloaderService } from './torrent-downloader.service';
import { TorrentDownloadRequestBody } from './torrent-downloader.types';

@Controller('torrent')
export class TorrentDownloaderController {
  constructor(private readonly TorrentDownloaderService: TorrentDownloaderService) {}

  @Post('download')
  async downloadAnime(@Body() body: TorrentDownloadRequestBody) {
    const loadingId = body.id;
    const filePath = body.filePath;

    this.TorrentDownloaderService.download(body.hash, filePath, loadingId);
  }
}
