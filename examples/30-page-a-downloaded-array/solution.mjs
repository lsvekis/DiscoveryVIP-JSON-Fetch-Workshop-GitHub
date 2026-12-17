export async function exercise(input) {
  const products = await (await fetch(input.url)).json();
  const start = (input.page - 1) * input.size;
  return products.slice(start, start + input.size).map(p => p.title);
}
