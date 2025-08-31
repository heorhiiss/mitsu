import { Torrent } from "../api/fetch-movie/types";

export const prepareTorrentSources = (torrents: Torrent[], episodeMappingId: number) => {
  return torrents.map((tor) => ({
    mappingId: episodeMappingId,
    torrentHash: tor.hash,
    quality: tor.quality,
    type: tor.type,
    videoCodec: tor.video_codec,
    bitDepth: tor.bit_depth,
    audioChannels: tor.audio_channels,
    size: tor.size,
    sizeBytes: tor.size_bytes,
  }));
};
