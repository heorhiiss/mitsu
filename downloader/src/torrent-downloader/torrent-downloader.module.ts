import { Module } from '@nestjs/common';
import { TorrentDownloaderController } from './torrent-downloader.controller';
import { TorrentDownloaderService } from './torrent-downloader.service';
import { ProgressService } from 'src/progress/progress.service';

@Module({
  controllers: [TorrentDownloaderController],
  providers: [TorrentDownloaderService, ProgressService],
  exports: [TorrentDownloaderService],
})
export class TorrentDownloaderModule {}
