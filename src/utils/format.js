export function formatPrice(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return '—';
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(number);
}

export function getDiscountPercent(product) {
  const price = Number(product?.price);
  const discount = Number(product?.discont_price);
  if (!price || !discount || discount >= price) return 0;
  return Math.round((1 - discount / price) * 100);
}

export function getCurrentPrice(product) {
  const discount = Number(product?.discont_price);
  return discount > 0 && discount < Number(product?.price) ? discount : Number(product?.price) || 0;
}
