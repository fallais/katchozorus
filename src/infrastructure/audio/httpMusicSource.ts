type Fetch = (input: string) => Promise<Response>;

/** Music files are served next to the other assets, one Opus file per track. */
export function createHttpMusicSource(
  assetsBaseUrl: string,
  fetcher: Fetch,
): (trackId: string) => Promise<ArrayBuffer> {
  return async (trackId) => {
    const url = `${assetsBaseUrl}assets/audio/music/${encodeURIComponent(trackId)}.webm`;
    const response = await fetcher(url);
    if (!response.ok) throw new Error(`Music "${trackId}" failed to load: HTTP ${response.status}`);
    return response.arrayBuffer();
  };
}
