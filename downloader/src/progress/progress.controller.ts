import { Controller, Get } from '@nestjs/common';
import { ScrapeDownloaderService } from 'src/scrape-downloader/scrape-downloader.service';
import { TorrentDownloaderService } from 'src/torrent-downloader/torrent-downloader.service';

@Controller('progress')
export class ProgressController {
  constructor(
    private readonly scrapeDownloaderService: ScrapeDownloaderService,
    private readonly torrentDownloaderService: TorrentDownloaderService,
  ) {}

  @Get()
  async getProgress() {
    const torrentProgress = this.torrentDownloaderService.getProgress();
    const scrapeProgress = this.scrapeDownloaderService.getProgress();

    return { ...torrentProgress, ...scrapeProgress };
  }
}
