import { Module } from '@nestjs/common';
import { ProgressController } from './progress.controller';
import { ScrapeDownloaderModule } from 'src/scrape-downloader/scrape-downloader.module';
import { TorrentDownloaderModule } from 'src/torrent-downloader/torrent-downloader.module';

@Module({
  imports: [ScrapeDownloaderModule, TorrentDownloaderModule],
  controllers: [ProgressController],
})
export class ProgressModule {}
