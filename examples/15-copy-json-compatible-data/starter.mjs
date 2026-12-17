export async function exercise(input) {
  const copy = { ...input };
  copy.preferences.theme = "dark";
  return copy;
}
