import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from '../schema';
import { Schema } from './types';

const dbUrl = process.env.DATABASE_URL || 'postgresql://heorhii:75315955@192.168.0.10:5432/media';

const db = drizzle({ connection: dbUrl, schema });

export default db;
