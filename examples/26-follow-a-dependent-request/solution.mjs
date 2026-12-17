export async function exercise(input) {
  const index = await (await fetch(input.url)).json();
  const person = await (await fetch(index.featured)).json();
  return person.name;
}
