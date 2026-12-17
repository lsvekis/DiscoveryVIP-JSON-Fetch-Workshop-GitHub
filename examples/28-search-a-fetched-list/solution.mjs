export async function exercise(input) {
  const products = await (await fetch(input.url)).json();
  const query = input.query.trim().toLowerCase();
  return products.filter(p => p.title.toLowerCase().includes(query)).map(p => p.title);
}
