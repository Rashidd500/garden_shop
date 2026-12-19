const API_BASE = (import.meta.env.VITE_API_URL || 'http://localhost:3333').replace(/\/$/, '');

export function getImageUrl(image) {
  if (!image) return '';
  if (/^(https?:)?\/\//i.test(image) || image.startsWith('data:')) return image;
  const path = image.startsWith('/') ? image : `/${image}`;
  return `${API_BASE}${path}`;
}

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers: { ...(options.body ? { 'Content-Type': 'application/json' } : {}), ...options.headers },
    });
  } catch {
    throw new Error('Could not connect to the server. Make sure the backend is running at localhost:3333.');
  }

  if (!response.ok) throw new Error(`Server error (${response.status}). Please try again.`);
  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) return null;
  return response.json();
}

export const api = {
  getCategories: () => request('/categories/all'),
  getProducts: () => request('/products/all'),
  getProduct: (id) => request(`/products/${encodeURIComponent(id)}`),
  getCategoryProducts: (id) => request(`/categories/${encodeURIComponent(id)}`),
  sendSale: (data) => request('/sale/send', { method: 'POST', body: JSON.stringify(data) }),
  sendOrder: (data) => request('/order/send', { method: 'POST', body: JSON.stringify(data) }),
};

export function normalizeProductResponse(payload) {
  if (Array.isArray(payload)) return payload[0] || null;
  if (payload && typeof payload === 'object' && payload.status === 'ERR') {
    throw new Error(payload.message || 'Product not found.');
  }
  return payload || null;
}

export function normalizeCategoryProducts(payload) {
  if (payload && typeof payload === 'object' && payload.status === 'ERR') {
    throw new Error(payload.message || 'Unable to load the category.');
  }
  if (Array.isArray(payload)) return { category: null, products: payload };
  return { category: payload?.category || null, products: Array.isArray(payload?.data) ? payload.data : [] };
}
