export async function exercise(input) {
  const index = await (await fetch(input.url)).json();
  const person = await (await fetch(input.url)).json();
  return person.name;
}
