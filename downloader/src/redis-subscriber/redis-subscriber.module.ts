import { Module } from '@nestjs/common';
import { RedisSubscriberService } from './redis-subscriber.service';
import { RetrieverService } from 'src/retriever/retriever.service';
import { ScrapeDownloaderService } from 'src/scrape-downloader/scrape-downloader.service';
import { TorrentDownloaderService } from 'src/torrent-downloader/torrent-downloader.service';
import { TorrentDownloaderModule } from 'src/torrent-downloader/torrent-downloader.module';
import { ScrapeDownloaderModule } from 'src/scrape-downloader/scrape-downloader.module';

@Module({
  imports: [TorrentDownloaderModule, ScrapeDownloaderModule],
  providers: [RedisSubscriberService, RetrieverService],
})
export class RedisSubscriberModule {}
