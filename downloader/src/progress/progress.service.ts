import { Inject, Injectable } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class ProgressService {
  constructor(@Inject('REDIS_PUBLISHER') private readonly redis: Redis) {}

  async updateProgress(id: string, value: number) {
    const data = await this.getLoadedMedia(id);

    this.redis.set(`media:${id}`, JSON.stringify({ ...data, downloadProgress: value, status: 'LOADING' }));
  }

  async finishDownloading(id: string) {
    const data = await this.getLoadedMedia(id);

    console.log(JSON.stringify({ ...data, status: 'LOADED', downloadProgress: 100 }), id);

    this.redis.set(`media:${id}`, JSON.stringify({ ...data, status: 'LOADED', downloadProgress: 100 }));
  }

  async getLoadedMedia(id: string) {
    const data = await this.redis.get(`media:${id}`);

    if (!data) return null;

    try {
      return JSON.parse(data);
    } catch (error) {
      return null;
    }
  }
}
