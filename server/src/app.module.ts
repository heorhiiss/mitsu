import { Module } from '@nestjs/common';
import { FilesModule } from './modules/files/files.module';
import { ConfigModule } from '@nestjs/config';
import { DrizzleModule } from './modules/drizzle/drizzle.module';
import { MediaModule } from './modules/media/media.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import path from 'path';
import { WatchModule } from './modules/watch/watch.module';
import { RedisModule } from './modules/redis/redis.module';

@Module({
  imports: [
    ServeStaticModule.forRoot({
      rootPath: path.join(process.cwd(), 'downloads'),
      serveRoot: '/static',
      serveStaticOptions: {
        index: false,
        fallthrough: false,
      },
    }),
    RedisModule,
    DrizzleModule,
    ConfigModule.forRoot({ isGlobal: true }),
    FilesModule,
    MediaModule,
    WatchModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
