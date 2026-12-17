export async function exercise(input) {
  return input.filter(product => product.stock === 0).map(p => p.title);
}
