import { Module } from '@nestjs/common';
import { ScrapeDownloaderController } from './scrape-downloader.controller';
import { RetrieverService } from 'src/retriever/retriever.service';
import { ScrapeDownloaderService } from './scrape-downloader.service';
import { ProgressService } from 'src/progress/progress.service';

@Module({
  controllers: [ScrapeDownloaderController],
  providers: [RetrieverService, ScrapeDownloaderService, ProgressService],
  exports: [ScrapeDownloaderService],
})
export class ScrapeDownloaderModule {}
