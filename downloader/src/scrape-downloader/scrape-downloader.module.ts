import { Module } from '@nestjs/common';
import { ScrapeDownloaderController } from './scrape-downloader.controller';
import { RetrieverService } from 'src/retriever/retriever.service';
import { ScrapeDownloaderService } from './scrape-downloader.service';

@Module({
  controllers: [ScrapeDownloaderController],
  providers: [RetrieverService, ScrapeDownloaderService],
  exports: [ScrapeDownloaderService],
})
export class ScrapeDownloaderModule {}
