import { Module } from '@nestjs/common';
import { WatchService } from './watch.service';
import { WatchController } from './watch.controller';
import { MediaService } from '../media/media.service';
import { DrizzleModule } from '../drizzle/drizzle.module';
import { StorageService } from '../storage/storage.service';

@Module({
  imports: [DrizzleModule],
  providers: [WatchService, MediaService, StorageService],
  controllers: [WatchController],
})
export class WatchModule {}
