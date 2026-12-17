export async function exercise(input) {
  return [...input].sort((a, b) => a.price - b.price).map(p => p.title);
}
