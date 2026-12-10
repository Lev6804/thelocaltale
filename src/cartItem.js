export const productToCartItem = (p) => ({
  key: `p:${p.slug}`,
  name: p.name,
  image: p.image,
  lines: (p.tiers ?? []).map((t, n) => `Tầng ${n + 1}: ${t}`),
  price: p.price,
})
