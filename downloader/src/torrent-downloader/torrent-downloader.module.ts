import { Module } from '@nestjs/common';
import { TorrentDownloaderController } from './torrent-downloader.controller';
import { TorrentDownloaderService } from './torrent-downloader.service';

@Module({
  controllers: [TorrentDownloaderController],
  providers: [TorrentDownloaderService],
  exports: [TorrentDownloaderService],
})
export class TorrentDownloaderModule {}
