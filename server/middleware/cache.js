// Simple in-memory cache
const cache = new Map();

const getCachedData = (key) => {
  const cached = cache.get(key);
  
  if (!cached) {
    return null;
  }

  const { data, expiry } = cached;
  
  if (Date.now() > expiry) {
    cache.delete(key);
    return null;
  }

  return data;
};

const setCachedData = (key, data, ttlSeconds = 300) => {
  const expiry = Date.now() + (ttlSeconds * 1000);
  cache.set(key, { data, expiry });
};

const clearCache = () => {
  cache.clear();
};

// Clean up expired entries every 5 minutes
setInterval(() => {
  const now = Date.now();
  for (const [key, value] of cache.entries()) {
    if (now > value.expiry) {
      cache.delete(key);
    }
  }
}, 300000);

module.exports = {
  getCachedData,
  setCachedData,
  clearCache
};
