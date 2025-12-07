import { Injectable, OnModuleInit, Inject } from '@nestjs/common';
import Redis from 'ioredis';
import { RetrieverService } from 'src/retriever/retriever.service';
import { ScrapeDownloaderService } from 'src/scrape-downloader/scrape-downloader.service';
import { TorrentDownloaderService } from 'src/torrent-downloader/torrent-downloader.service';
import { parseM3U8Master } from 'src/utils/parse-m3u8-master';

@Injectable()
export class RedisSubscriberService implements OnModuleInit {
  constructor(
    @Inject('REDIS_SUBSCRIBER') private readonly redis: Redis,
    private readonly ScrapeDownloaderService: ScrapeDownloaderService,
    private readonly TorrentDownloaderService: TorrentDownloaderService,
    private readonly RetrieverService: RetrieverService,
  ) {}

  onModuleInit() {
    this.redis.subscribe('download:start', (err, count) => {
      if (err) console.error('Failed to subscribe:', err);
      else console.log(`Subscribed to ${count} channel(s).`);
    });

    this.redis.on('message', async (channel, message) => {
      const data = JSON.parse(message);

      switch (channel) {
        case 'download:start':
          const id = data.id;
          const source = data.source;
          const filePath = data.filePath;

          if (source === 'YTS') {
            const hash = data.hash;
            this.TorrentDownloaderService.download(hash, filePath, id);
          } else if (source === 'ANIWATCH') {
            const url = data.url;

            const { m3u8MasterUrl, subtitlesUrl } = await this.RetrieverService.retrieveMediaSources(url);

            const m3u8MasterFile = await this.RetrieverService.retrieveM3u8File(m3u8MasterUrl);
            const baseUrl = m3u8MasterUrl.replace('/master.m3u8', '');

            const qualities = parseM3U8Master(m3u8MasterFile, baseUrl);

            const prefferedQuality = qualities.find(({ resolution }) => resolution?.includes('1080')) || qualities[0];

            this.ScrapeDownloaderService.downloadSubtitles(subtitlesUrl, id).then(() =>
              this.ScrapeDownloaderService.download(prefferedQuality.url, filePath, id),
            );
          }

          break;
      }
    });
  }
}
