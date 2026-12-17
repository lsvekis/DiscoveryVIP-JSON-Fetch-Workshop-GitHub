export async function exercise(input) {
  const url = "samples/" + "missing.json";
  const response = await fetch(url);
  if (!response.ok) throw Error("HTTP " + response.status);
  return (await response.json()).message;
}
