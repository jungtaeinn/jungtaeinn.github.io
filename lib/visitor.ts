const COUNTAPI_BASE = 'https://countapi.mileshilliard.com/api/v1';
const COUNTER_KEY_TOTAL = 'jungtaeinn-github-io-total-visitors';

function getTodayKey(): string {
  const now = new Date();
  const kst = new Date(now.getTime() + 9 * 60 * 60 * 1000);
  const today = kst.toISOString().slice(0, 10);
  return `jungtaeinn-github-io-visitors-${today}`;
}

export interface VisitorData {
  total: number | null;
  today: number | null;
}

let cachedPromise: Promise<VisitorData> | null = null;

async function fetchCount(endpoint: 'get' | 'hit', key: string): Promise<number | null> {
  try {
    const res = await fetch(`${COUNTAPI_BASE}/${endpoint}/${key}`, {
      signal: AbortSignal.timeout(5000),
      cache: 'no-store',
      credentials: 'omit',
      redirect: 'error',
      referrerPolicy: 'no-referrer',
    });
    // CountAPI creates a counter on its first hit.
    if (endpoint === 'get' && res.status === 404 && (await res.json()).error === 'Key not found') return 0;
    if (!res.ok) return null;
    const data = await res.json();
    const value = typeof data?.value === 'string' && /^\d+$/.test(data.value)
      ? Number(data.value) : data?.value;
    return Number.isSafeInteger(value) && value >= 0 ? value : null;
  } catch {
    return null;
  }
}

// The two translations share a slug. Only opening the article increments it.
const counted = new Set<string>();
const inFlight = new Map<string, Promise<number | null>>();

export function getPostViews(slug: string, article: boolean): Promise<number | null> {
  const key = `jungtaeinn-github-io-post-${slug}`;
  const pending = inFlight.get(key);
  if (pending) return pending;
  if (!article) return fetchCount('get', key);

  const task = (async () => {
    let seen = counted.has(key);
    try {
      seen ||= sessionStorage.getItem(key) === '1';
    } catch { /* Storage may be disabled. Use the in-memory set. */ }
    if (seen) return fetchCount('get', key);

    const views = await fetchCount('hit', key);
    if (views !== null) {
      counted.add(key);
      try { sessionStorage.setItem(key, '1'); } catch { /* In-memory only. */ }
    }
    return views;
  })();
  inFlight.set(key, task);
  return task.finally(() => inFlight.delete(key));
}

/**
 * 방문자 수(전체 + 오늘)를 조회하거나 카운트를 증가시킵니다.
 * @description 세션당 1회만 hit(+1)하고, 이후에는 get으로 조회만 합니다.
 * 동일 세션 내에서 여러 번 호출해도 API 요청은 1회만 발생합니다 (캐싱된 Promise 반환).
 * 오늘 카운터는 날짜별 키(YYYY-MM-DD)를 사용하여 매일 자동 초기화됩니다.
 */
export function getVisitorCount(): Promise<VisitorData> {
  if (cachedPromise) return cachedPromise;

  cachedPromise = (async () => {
    try {
      const hasVisited = sessionStorage.getItem('_vc');
      const endpoint = hasVisited ? 'get' : 'hit';

      const [total, today] = await Promise.all([
        fetchCount(endpoint, COUNTER_KEY_TOTAL),
        fetchCount(endpoint, getTodayKey()),
      ]);

      if (!hasVisited) {
        sessionStorage.setItem('_vc', '1');
      }

      return { total, today };
    } catch {
      cachedPromise = null;
      return { total: null, today: null };
    }
  })();

  return cachedPromise;
}
