export async function exercise(input) {
  return input.filter(p => typeof p.title === "string" && p.title.trim() !== "" && typeof p.price === "number").map(p => p.id);
}
