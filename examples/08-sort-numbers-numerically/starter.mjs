export async function exercise(input) {
  return [...input].sort((a, b) => b.price - a.price).map(p => p.title);
}
