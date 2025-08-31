import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { MediaService } from './media.service';
import { validatePositiveNumber } from '../../shared/utils/validate-number';
import { PAGE_SIZE } from '../../shared/consts';
import { FilesService } from '../files/files.service';
import { StorageService } from '../storage/storage.service';

@Controller('media')
export class MediaController {
  constructor(
    private readonly MediaService: MediaService,
    private readonly FilesService: FilesService,
    private readonly StorageService: StorageService,
  ) {}

  @Get(':id')
  getMediaData(@Param('id') mediaId: string) {
    const validatedId = validatePositiveNumber(mediaId);

    if (!validatedId) throw new BadRequestException();

    return this.MediaService.getMediaData(Number(mediaId));
  }

  @Get()
  async getAll(
    @Query('query') query: string,
    @Query('page') page: string,
    @Query('type') type: string,
    @Query('status') status: string,
  ) {
    const downloadedMedia = this.FilesService.detect();

    const mediaType = validateType(type);

    await this.StorageService.updateProgress();

    const shownMediaIds =
      status === 'loaded'
        ? downloadedMedia.map((item) => Number(item.path)).concat(this.StorageService.getAllInProgressMedia())
        : undefined;

    const offset = PAGE_SIZE * (validatePositiveNumber(page, 1) - 1);

    const data = await this.MediaService.getMedia({
      query,
      offset,
      limit: PAGE_SIZE,
      type: mediaType,
      ids: shownMediaIds,
    });

    const responseData = data.map((media) => {
      const isLoaded = !(
        !downloadedMedia.find((item) => item.path === media.id.toString()) ||
        downloadedMedia.find((item) => item.path === media.id.toString())!.content.length === 0
      );

      const progress = this.StorageService.getProgress(media.id, 1);
      const loadingPercentage = !isLoaded && progress !== null ? progress : null;

      return {
        ...media,
        loadingPercentage,
        isLoaded,
      };
    });

    return responseData;
  }

  @Get(':id/:episode')
  async getOne(@Param('id') mediaId: string, @Param('episode') episodeNumber: string) {
    const validatedId = validatePositiveNumber(mediaId);
    const validatedEpisode = validatePositiveNumber(episodeNumber);

    if (!validatedId || !validatedEpisode) throw new NotFoundException();

    const episode = this.FilesService.getMediaFiles(validatedId);

    if (!episode) throw new NotFoundException();

    return episode;
  }

  @Delete(':id')
  removeStoredMedia(@Param('id') mediaId: string) {
    const validatedId = validatePositiveNumber(mediaId);

    if (!validatedId) throw new BadRequestException();

    this.FilesService.removeMedia(mediaId);
  }

  @Post(':id/download')
  async load(@Param('id') mediaId: string, @Body() body: Record<string, string>) {
    const validatedId = validatePositiveNumber(mediaId);
    const validatedEpisode = validatePositiveNumber(body.episode) ?? 1;
    const validatedSource = validateSource(body.source);

    if (!validatedId || !validatedSource) throw new BadRequestException();

    await this.StorageService.loadMedia(validatedId, validatedSource, validatedEpisode);
  }
}

function validateSource(value: unknown) {
  if (value === 'ANIWATCH' || value === 'YTS') return value;

  return null;
}

function validateType(value: unknown) {
  if (value === 'ANIME' || value === 'MOVIE') return value;

  return undefined;
}
