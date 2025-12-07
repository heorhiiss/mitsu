import { Injectable, OnModuleInit, Inject } from '@nestjs/common';
import Redis from 'ioredis';
import { FilesService } from './files.service';

@Injectable()
export class FilesScanService implements OnModuleInit {
  constructor(
    @Inject('REDIS_PUBLISHER') private readonly redis: Redis,
    private readonly FilesService: FilesService,
  ) {}

  async onModuleInit() {
    const media = await this.FilesService.scanMedia();

    for (const item of media) {
      const mediaData = JSON.stringify({
        url: item.url,
        subtitles: item.subtitles,
        downloadProgress: 100,
        status: 'LOADED',
      });

      await this.redis.set(`media:${item.id}:${item.episodeId}:${item.source.toUpperCase()}`, mediaData);
    }
  }
}
