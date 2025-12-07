import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { DrizzleAsyncProvider } from '../drizzle/drizzle.provider';
import { schema, NodePgDatabase, eq, and, type Schema, type Provider } from '@mitsu/db';
import path from 'path';
import { getLoadingId } from 'src/shared/utils/getLoadingId';
import Redis from 'ioredis';
import { providers } from 'src/shared/consts';
import { StorageItem } from 'src/shared/types/general';

@Injectable()
export class StorageService {
  constructor(
    @Inject(DrizzleAsyncProvider) private db: NodePgDatabase<Schema>,
    @Inject('REDIS_PUBLISHER') private redis: Redis,
  ) {}

  async loadMedia(mediaId: number, a: Provider, episode: number) {
    const source = 'ANIWATCH' as Provider;
    const ep = await this._selectEpisodeByMediaIdAndEpisodeNumber(mediaId, episode);

    if (!ep) throw new NotFoundException();

    const mapping = await this._selectEpisodeMappingByProviderAndEpisodeId(ep.id, source);

    const folderName = this._constructFolderPath(mediaId, source, ep.number);

    const loadingId = getLoadingId(mediaId, episode, source);

    const mediaData = JSON.stringify({
      url: null,
      subtitles: null,
      downloadProgress: 0,
      status: 'LOADING',
    });

    await this.redis.set(`media:${mediaId}:${episode}:${source}`, mediaData);

    if (source === 'ANIWATCH') {
      const episodeSource = await this._selectScrapeSourceByMappingId(mapping.id);

      console.log(episodeSource, mapping);

      this._downloadScrapeSource(folderName, episodeSource.url, loadingId);
    } else if (source === 'YTS') {
      const episodeSource = await this._selectTorrentSourceByMappingId(mapping.id);

      this._downloadTorrentSource(folderName, episodeSource.torrentHash, loadingId);
    }
  }

  async getLoadedMediaBySource(mediaId: number, episode: number, provider: Provider): Promise<StorageItem | null> {
    const res = await this.redis.get(`media:${mediaId}:${episode}:${provider}`);

    if (!res) return null;

    try {
      return JSON.parse(res);
    } catch (error) {
      return null;
    }
  }

  async getLoadedMediaIds() {
    const keys = await this.redis.keys('media:*');

    return keys.map((key) => Number(key.split(':')[1]));
  }

  async getLoadedMedia(mediaId: number, episode: number): Promise<StorageItem[]> {
    const data = await Promise.all(
      providers.map((provider) => this.getLoadedMediaBySource(mediaId, episode, provider)),
    );

    return data.filter((item) => item !== null);
  }

  private async _selectEpisodeByMediaIdAndEpisodeNumber(mediaId: number, episode: number) {
    const data = await this.db
      .select()
      .from(schema.episode)
      .where(and(eq(schema.episode.mediaId, mediaId), eq(schema.episode.number, episode)));

    return data[0] ?? null;
  }

  private async _selectEpisodeMappingByProviderAndEpisodeId(episodeId: number, source: Provider) {
    const data = await this.db
      .select()
      .from(schema.episodeMapping)
      .where(and(eq(schema.episodeMapping.providerId, source), eq(schema.episodeMapping.episodeId, episodeId)));

    return data[0] ?? null;
  }

  private async _selectScrapeSourceByMappingId(mappingId: number) {
    const data = await this.db.select().from(schema.scrapeSource).where(eq(schema.scrapeSource.mappingId, mappingId));

    return data[0] ?? null;
  }

  private async _selectTorrentSourceByMappingId(mappingId: number) {
    const data = await this.db.select().from(schema.torrentSource).where(eq(schema.torrentSource.mappingId, mappingId));

    return data[0] ?? null;
  }

  private _downloadTorrentSource(resultFolder: string, hash: string, id: string) {
    const message = JSON.stringify({
      source: 'YTS',
      hash: hash,
      id,
      filePath: path.join(resultFolder, 'source.mp4'),
    });

    this.redis.publish('download:start', message);
  }

  private _downloadScrapeSource(resultFolder: string, url: string, id: string) {
    const message = JSON.stringify({
      source: 'ANIWATCH',
      url,
      id,
      filePath: path.join(resultFolder, 'source.mp4'),
    });

    this.redis.publish('download:start', message);
  }

  private _constructFolderPath(mediaId: number, provider: Provider, episode: number) {
    return path.join(mediaId.toString(), episode.toString(), provider.toLowerCase());
  }
}
