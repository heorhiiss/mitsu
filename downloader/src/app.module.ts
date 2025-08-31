import { Module } from '@nestjs/common';
import { ScrapeDownloaderModule } from './scrape-downloader/scrape-downloader.module';
import { TorrentDownloaderModule } from './torrent-downloader/torrent-downloader.module';
import { ProgressModule } from './progress/progress.module';

@Module({
  imports: [ScrapeDownloaderModule, TorrentDownloaderModule, ProgressModule],
})
export class AppModule {}
