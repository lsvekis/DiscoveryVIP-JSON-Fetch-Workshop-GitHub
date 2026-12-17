export async function exercise(input) {
  return [...new Set(input.flatMap(p => p.tags))];
}
