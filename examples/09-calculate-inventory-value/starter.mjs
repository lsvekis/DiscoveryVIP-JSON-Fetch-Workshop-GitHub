export async function exercise(input) {
  return input.reduce((sum, p) => sum + p.price, 0);
}
