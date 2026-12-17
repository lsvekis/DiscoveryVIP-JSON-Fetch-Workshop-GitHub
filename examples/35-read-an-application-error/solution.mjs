export async function exercise(input) {
  const data = await (await fetch(input.url)).json();
  return data.error ? data.error.message : "Ready";
}
