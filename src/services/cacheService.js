// very small TTL cache using localStorage in-memory fallback
const memory = {};

export default {
  get(key, unit){
    const k = `${key}__${unit}`;
    try {
      const raw = localStorage.getItem(`cache_${k}`);
      if(!raw) return null;
      const parsed = JSON.parse(raw);
      const now = Math.floor(Date.now()/1000);
      if(parsed.expireAt && parsed.expireAt > now) return parsed.value;
      localStorage.removeItem(`cache_${k}`);
      return null;
    } catch(e){
      const m = memory[k];
      if(m && m.expireAt > Date.now()/1000) return m.value;
      return null;
    }
  },

  set(key, unit, value, ttlSeconds=60){
    const k = `${key}__${unit}`;
    const expireAt = Math.floor(Date.now()/1000) + ttlSeconds;
    try {
      localStorage.setItem(`cache_${k}`, JSON.stringify({value, expireAt}));
    } catch(e){
      memory[k] = {value, expireAt};
    }
  }
};
