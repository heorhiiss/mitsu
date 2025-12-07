import { Module } from '@nestjs/common';
import { ScrapeDownloaderModule } from './scrape-downloader/scrape-downloader.module';
import { TorrentDownloaderModule } from './torrent-downloader/torrent-downloader.module';
import { RedisModule } from './redis/redis.module';
import { RedisSubscriberModule } from './redis-subscriber/redis-subscriber.module';

@Module({
  imports: [ScrapeDownloaderModule, TorrentDownloaderModule, RedisModule, RedisSubscriberModule],
})
export class AppModule {}
