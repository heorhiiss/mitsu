import { Module, Global } from '@nestjs/common';
import Redis from 'ioredis';

@Global()
@Module({
  providers: [
    {
      provide: 'REDIS_PUBLISHER',
      useFactory: () => {
        return new Redis({ host: '127.0.0.1', port: 6379 });
      },
    },
    {
      provide: 'REDIS_SUBSCRIBER',
      useFactory: () => {
        const client = new Redis({ host: '127.0.0.1', port: 6379 });
        return client;
      },
    },
  ],
  exports: ['REDIS_PUBLISHER', 'REDIS_SUBSCRIBER'],
})
export class RedisModule {}
