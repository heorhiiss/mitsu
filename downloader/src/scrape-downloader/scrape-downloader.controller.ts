import { Body, Controller, Post } from '@nestjs/common';
import { RetrieverService } from 'src/retriever/retriever.service';
import { parseM3U8Master } from 'src/utils/parse-m3u8-master';
import { ScrapeDownloaderService } from './scrape-downloader.service';
import { DownloadRequestBody } from './scrape-downloader.types';
import path from 'path';

@Controller('scrape')
export class ScrapeDownloaderController {
  constructor(
    private readonly RetrieverService: RetrieverService,
    private readonly ScrapeDownloaderService: ScrapeDownloaderService,
  ) {}

  @Post('download')
  async downloadAnime(@Body() body: DownloadRequestBody) {
    const loadingId = body.id;
    const filePath = body.filePath;

    const { m3u8MasterUrl, subtitlesUrl } = await this.RetrieverService.retrieveMediaSources(body.url);
    const m3u8MasterFile = await this.RetrieverService.retrieveM3u8File(m3u8MasterUrl);
    const baseUrl = m3u8MasterUrl.replace('/master.m3u8', '');

    const qualities = parseM3U8Master(m3u8MasterFile, baseUrl);

    const prefferedQuality = qualities.find(({ resolution }) => resolution?.includes(body.quality)) || qualities[0];

    this.ScrapeDownloaderService.downloadSubtitles(subtitlesUrl, loadingId).then(() =>
      this.ScrapeDownloaderService.download(prefferedQuality.url, filePath, loadingId),
    );
  }
}
