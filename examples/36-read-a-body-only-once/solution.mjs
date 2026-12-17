export async function exercise(input) {
  const response = await fetch(input.url);
  const text = await response.clone().text();
  const data = await response.json();
  return { hasText: text.length > 0, name: data.name };
}
