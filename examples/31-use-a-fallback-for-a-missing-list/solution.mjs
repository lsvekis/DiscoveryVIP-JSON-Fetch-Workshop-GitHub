export async function exercise(input) {
  const response = await fetch(input.url);
  if (!response.ok) return [];
  return response.json();
}
