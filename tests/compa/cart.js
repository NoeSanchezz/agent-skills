const carts = new Map();

export function addItem(userId, item) {
  const cart = carts.get(userId) ?? { items: [], expires: 0 };
  const same = cart.items.find((i) => i.sku === item.sku);
  if (same) same.qty = Math.min(same.qty + item.qty, 10);
  else cart.items.push({ ...item });
  cart.expires = Date.now() + 30 * 60 * 1000;
  carts.set(userId, cart);
}

export function getCart(userId) {
  const cart = carts.get(userId);
  if (!cart || cart.expires < Date.now()) return [];
  return cart.items;
}
