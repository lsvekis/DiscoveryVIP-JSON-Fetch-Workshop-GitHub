export async function exercise(input) {
  const data = await (await fetch(input.url)).json();
  return data.length === 0 ? "Nothing found" : data.length;
}
