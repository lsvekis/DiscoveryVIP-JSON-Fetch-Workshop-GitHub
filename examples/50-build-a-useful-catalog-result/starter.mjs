export async function exercise(input) {
  const response = await fetch(input.url);
  if (!response.ok) throw Error("HTTP " + response.status);
  const products = await response.json();
  if (!Array.isArray(products)) throw Error("Expected a list");
  const items = products.filter(p => p.stock > 0 && p.price <= input.maximum)
    .sort((a, b) => b.price - a.price)
    .map(p => ({ title: p.title, price: p.price }));
  return { count: items.length, items };
}
