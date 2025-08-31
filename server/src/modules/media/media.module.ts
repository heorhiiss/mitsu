import { Module } from '@nestjs/common';
import { MediaController } from './media.controller';
import { MediaService } from './media.service';
import { DrizzleModule } from '../drizzle/drizzle.module';
import { FilesService } from '../files/files.service';
import { StorageService } from '../storage/storage.service';

@Module({
  imports: [DrizzleModule],
  controllers: [MediaController],
  providers: [MediaService, StorageService, FilesService],
})
export class MediaModule {}
