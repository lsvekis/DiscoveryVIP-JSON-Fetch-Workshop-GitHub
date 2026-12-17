export async function exercise(input) {
  const response = await fetch(input.url);
  const products = await response.json();
  return products.map(p => p.title);
}
