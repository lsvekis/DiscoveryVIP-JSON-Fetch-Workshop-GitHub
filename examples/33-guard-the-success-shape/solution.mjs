export async function exercise(input) {
  const data = await (await fetch(input.url)).json();
  return Array.isArray(data) ? data.map(p => p.title) : [];
}
