export async function exercise(input) {
  return [...new Set(input.map(p => p.tags))];
}
