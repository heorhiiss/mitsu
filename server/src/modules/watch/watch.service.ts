import { Injectable } from '@nestjs/common';
import { MediaService } from '../media/media.service';
import { FilesService } from '../files/files.service';

@Injectable()
export class WatchService {
  constructor(
    private readonly FilesService: FilesService,
    private readonly MediaService: MediaService,
  ) {}

  async getWatchEpisodes(mediaId: number) {
    const episodes = await this.MediaService.getEpisodes(mediaId);

    const files = this.FilesService.getMediaFiles(mediaId);

    const mappedEpisodes = episodes.map((item) => ({
      title: item.title,
      number: item.number,
      sources: files?.find((source) => source.episode === item.number.toString())?.sources ?? null,
    }));

    return mappedEpisodes;
  }
}
