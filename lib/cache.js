class Cache {
  constructor(ttl = 3600) { // Default TTL: 1 hour
    this.cache = new Map();
    this.ttl = ttl * 1000;
  }

  get(key) {
    const item = this.cache.get(key);
    if (!item) return null;

    if (Date.now() > item.expiry) {
      this.cache.delete(key);
      return null;
    }

    return item.value;
  }

  set(key, value) {
    this.cache.set(key, {
      value,
      expiry: Date.now() + this.ttl
    });
  }

  delete(key) {
    this.cache.delete(key);
  }

  clear() {
    this.cache.clear();
  }
}

// Global instance to persist across HMR in development if possible, 
// though standard Node process persistence is usually enough for simple cases.
if (!global.apiCache) {
  global.apiCache = new Cache();
}

export default global.apiCache;
