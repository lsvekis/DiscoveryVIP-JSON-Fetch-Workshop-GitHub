export async function exercise(input) {
  const query = new URLSearchParams({ mode: "page", page: input.page, size: input.size });
  const response = await fetch("api/demo.php?" + query);
  const data = await response.json();
  return { titles: data.items.map(p => p.title), nextPage: data.nextPage };
}
