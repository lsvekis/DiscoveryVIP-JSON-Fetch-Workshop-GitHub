export async function exercise(input) {
  return input.filter(p => typeof p.title === "string").map(p => p.id);
}
