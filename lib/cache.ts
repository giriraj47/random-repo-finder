interface CacheItem<T> {
  value: T;
  expiry: number;
}

class Cache {
  private cache: Map<string, CacheItem<any>>;
  private ttl: number;

  constructor(ttlInSeconds: number = 3600) { // Default TTL: 1 hour
    this.cache = new Map();
    this.ttl = ttlInSeconds * 1000;
  }

  get<T>(key: string): T | null {
    const item = this.cache.get(key);
    if (!item) return null;

    if (Date.now() > item.expiry) {
      this.cache.delete(key);
      return null;
    }

    return item.value as T;
  }

  set<T>(key: string, value: T): void {
    this.cache.set(key, {
      value,
      expiry: Date.now() + this.ttl
    });
  }

  delete(key: string): void {
    this.cache.delete(key);
  }

  clear(): void {
    this.cache.clear();
  }
}

// Global augmentation for development HMR persistence
declare global {
  var apiCache: Cache | undefined;
}

if (!globalThis.apiCache) {
  globalThis.apiCache = new Cache();
}

export default globalThis.apiCache as Cache;
