import { Controller, Get, NotFoundException, Param } from '@nestjs/common';
import { WatchService } from './watch.service';
import { validatePositiveNumber } from 'src/shared/utils/validate-number';
import { StorageService } from '../storage/storage.service';

@Controller('watch')
export class WatchController {
  constructor(
    private readonly StorageService: StorageService,
    private readonly WatchService: WatchService,
  ) {}

  @Get(':id')
  async getOne(@Param('id') mediaId: string) {
    const validatedId = validatePositiveNumber(mediaId);

    if (!validatedId) throw new NotFoundException();

    const episodes = await this.WatchService.getWatchEpisodes(validatedId);

    return episodes.map((item) => ({
      ...item,
      loadingPercentage: this.StorageService.getProgress(Number(mediaId), item.number),
    }));
  }
}
