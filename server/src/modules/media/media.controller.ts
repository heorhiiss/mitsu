import { BadRequestException, Body, Controller, Delete, Get, Param, Post, Query } from '@nestjs/common';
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
    const mediaType = validateType(type);

    const downloadedMedia = await this.StorageService.getLoadedMediaIds();

    const shownMediaIds = status === 'loaded' ? downloadedMedia : undefined;

    const offset = PAGE_SIZE * (validatePositiveNumber(page, 1) - 1);

    const data = await this.MediaService.getMedia({
      query,
      offset,
      limit: PAGE_SIZE,
      type: mediaType,
      ids: shownMediaIds,
    });

    const dataWithDownloadProgress = Promise.all(
      data.map(async (item) => {
        const storageItems = await this.StorageService.getLoadedMedia(item.id, 1);

        const isDownloadingOrDownloaded = storageItems.some((item) => item);

        if (isDownloadingOrDownloaded) {
          const preferredSource = storageItems.reduce(
            (prev, curr) => (prev.downloadProgress > curr.downloadProgress ? prev : curr),
            storageItems[0],
          );

          return {
            ...item,
            downloadProgress: preferredSource.downloadProgress,
            downloadStatus: preferredSource.status,
          };
        }

        return {
          ...item,
          downloadProgress: null,
          downloadStatus: 'NOT_LOADED',
        };
      }),
    );

    return dataWithDownloadProgress;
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
