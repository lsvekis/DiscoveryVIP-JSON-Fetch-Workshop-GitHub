export async function exercise(input) {
  const url = "samples/" + encodeURIComponent(input.name);
  const response = await fetch(url);
  if (!response.ok) throw Error("HTTP " + response.status);
  return (await response.json()).message;
}
