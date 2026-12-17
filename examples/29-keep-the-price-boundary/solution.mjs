export async function exercise(input) {
  const products = await (await fetch(input.url)).json();
  return products.filter(p => p.price >= input.minimum).map(p => p.title);
}
