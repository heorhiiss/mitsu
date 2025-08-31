import { ConfigService } from '@nestjs/config';
import { NodePgDatabase, drizzle, schema, Pool } from '@mitsu/db';

export const DrizzleAsyncProvider = 'DrizzleAsyncProvider';

export const drizzleProvider = [
  {
    provide: DrizzleAsyncProvider,
    inject: [ConfigService],
    useFactory: async (configService: ConfigService) => {
      const connectionString = 'postgresql://heorhii:75315955@192.168.0.10:5432/media';

      const pool = new Pool({
        connectionString,
      });

      return drizzle({ client: pool, schema }) as NodePgDatabase<typeof schema>;
    },
  },
];
