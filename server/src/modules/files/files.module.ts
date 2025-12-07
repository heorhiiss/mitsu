import { Module } from '@nestjs/common';
import { FilesService } from './files.service';
import { FilesScanService } from './files-scan.service';

@Module({
  providers: [FilesService, FilesScanService],
})
export class FilesModule {}
