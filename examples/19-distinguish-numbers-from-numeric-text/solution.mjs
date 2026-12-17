export async function exercise(input) {
  return typeof input.amount === "number" && Number.isFinite(input.amount);
}
