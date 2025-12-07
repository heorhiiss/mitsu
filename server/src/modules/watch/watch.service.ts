import { Injectable } from '@nestjs/common';
import { MediaService } from '../media/media.service';
import { StorageService } from '../storage/storage.service';

@Injectable()
export class WatchService {
  constructor(
    private readonly MediaService: MediaService,
    private readonly StorageService: StorageService,
  ) {}

  async getWatchEpisodes(mediaId: number) {
    const episodes = await this.MediaService.getEpisodes(mediaId);

    const mappedEpisodes = await Promise.all(
      episodes.map(async (item) => {
        const sources = await this.StorageService.getLoadedMedia(mediaId, item.number);

        return {
          title: item.title,
          number: item.number,
          sources: sources,
        };
      }),
    );

    return mappedEpisodes;
  }
}
