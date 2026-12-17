export async function exercise(input) {
  const copy = JSON.parse(JSON.stringify(input));
  copy.preferences.theme = "dark";
  return copy;
}
