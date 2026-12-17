export async function exercise(input) {
  const response = await fetch(input.url);
  const data = await response.json();
  return data.name;
}
