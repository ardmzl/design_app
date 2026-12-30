export async function searchSearxng(baseUrl: string, query: string, signal: AbortSignal) {
  const endpoint = new URL('search', baseUrl.replace(/\/+$/, '') + '/');
  endpoint.searchParams.set('q', query);
  endpoint.searchParams.set('format', 'json');
  const response = await fetch(endpoint, { signal, redirect: 'error' });
  if (!response.ok) throw new Error(`SearXNG HTTP ${response.status}`);
  const payload = await response.json();
  const results = payload && typeof payload === 'object' && 'results' in payload ? payload.results : null;
  if (!Array.isArray(results)) throw new Error('Invalid SearXNG search response');
  if (results.length === 0 && payload && typeof payload === 'object' &&
      'unresponsive_engines' in payload && Array.isArray(payload.unresponsive_engines) &&
      payload.unresponsive_engines.length > 0) {
    throw new Error('SearXNG upstream engines unavailable');
  }
  return results.flatMap((result: unknown) => {
    if (!result || typeof result !== 'object') return [];
    const { title, url } = result as Record<string, unknown>;
    return typeof title === 'string' && typeof url === 'string' ? [{ title, url }] : [];
  });
}
