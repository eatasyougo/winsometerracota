export const FREE_SHIPPING_OVER = 1499;
export const SHIPPING_FEE = 79;

export function quote(items: { price: number; qty: number }[]) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping =
    subtotal === 0 || subtotal >= FREE_SHIPPING_OVER ? 0 : SHIPPING_FEE;
  return { subtotal, shipping, total: subtotal + shipping };
}

export function formatINR(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
