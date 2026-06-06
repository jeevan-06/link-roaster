const BASE_URL = import.meta.env.VITE_API_URL || '';

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}/api${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const err = new Error(data.message || `HTTP ${res.status}`);
    err.code = data.error;
    err.status = res.status;
    throw err;
  }

  return data;
}

export const api = {
  roast: (url, personality) =>
    request('/roast', {
      method: 'POST',
      body: JSON.stringify({ url, personality }),
    }),

  battle: (urlA, urlB) => 
    request('/roast/battle', {
      method: 'POST',
      body: JSON.stringify({ urlA, urlB })
    }),

  getRoasts: ({ limit = 20, offset = 0 } = {}) => {
    const params = new URLSearchParams({ limit, offset });
    return request(`/roasts?${params}`);
  },

  getRoastById: (id) => request(`/roasts/${id}`),
  deleteRoast: (id) => request(`/roasts/${id}`, { method: 'DELETE' }),
  getStats: () => request('/roasts/stats'),
  search: (q) => request(`/roasts/search?q=${encodeURIComponent(q)}`),
};
