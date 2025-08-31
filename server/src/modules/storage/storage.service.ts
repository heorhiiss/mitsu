import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { DrizzleAsyncProvider } from '../drizzle/drizzle.provider';
import { schema, NodePgDatabase, eq, and, type Schema, type Provider } from '@mitsu/db';
import axios from 'axios';
import path from 'path';
import { providers } from 'src/shared/consts';

@Injectable()
export class StorageService {
  private progress: Record<string, number> = {};
  private lastProgressUpdate = 0;

  constructor(@Inject(DrizzleAsyncProvider) private db: NodePgDatabase<Schema>) {
    setInterval(this.updateProgress.bind(this), 10000);
  }

  getProgress(mediaId: number, episode: number) {
    const progress =
      this.progress[`${mediaId}.${episode}.${providers[0]}`] ||
      this.progress[`${mediaId}.${episode}.${providers[1]}`] ||
      null;

    return progress;
  }

  getAllInProgressMedia() {
    const inProgressKeys = Object.keys(this.progress).map((item) => Number(item.split('.')[0]));

    return Array.from(new Set(inProgressKeys));
  }

  getAllInProgressEpisodes() {
    const inProgressKeys = Object.keys(this.progress);

    const episodes = inProgressKeys.map((key) => {
      const [mediaId, episode] = key.split('.');

      return {
        mediaId: Number(mediaId),
        episode: Number(episode),
      };
    });

    const uniqueEpisodes = Array.from(new Map(episodes.map((ep) => [`${ep.mediaId}.${ep.episode}`, ep])).values());

    return uniqueEpisodes;
  }

  getProgressBySources(mediaId: string, episode: number) {
    return providers.map((provider) => ({
      provider,
      progress: this.progress[`${mediaId}.${episode}.${provider}`],
    }));
  }

  async loadMedia(mediaId: number, source: Provider, episode: number) {
    const ep = await this._selectEpisodeByMediaIdAndEpisodeNumber(mediaId, episode);

    if (!ep) throw new NotFoundException();

    const mapping = await this._selectEpisodeMappingByProviderAndEpisodeId(ep.id, source);

    const folderName = this._constructFolderPath(mediaId, source, ep.number);

    const loadingId = `${mediaId}.${episode}.${source}`;

    if (source === 'ANIWATCH') {
      const episodeSource = await this._selectScrapeSourceByMappingId(mapping.id);

      this._downloadScrapeSource(folderName, episodeSource.url, loadingId);
    } else if (source === 'YTS') {
      const episodeSource = await this._selectTorrentSourceByMappingId(mapping.id);

      this._downloadTorrentSource(folderName, episodeSource.torrentHash, loadingId);
    }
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
    return axios.post('http://localhost:8000/api/torrent/download', {
      folderName: resultFolder,
      fileName: 'source.mp4',
      hash: hash,
      id,
    });
  }

  private _downloadScrapeSource(resultFolder: string, url: string, id: string) {
    return axios.post('http://localhost:8000/api/scrape/download', {
      quality: '720p',
      folderName: resultFolder,
      fileName: 'source.mp4',
      url: url,
      id,
    });
  }

  private _constructFolderPath(mediaId: number, provider: Provider, episode: number) {
    return path.join(mediaId.toString(), episode.toString(), provider.toLowerCase());
  }

  async updateProgress() {
    const { data } = await axios.get<Record<string, number>>('http://localhost:8000/api/progress');

    this.progress = data;
  }
}
