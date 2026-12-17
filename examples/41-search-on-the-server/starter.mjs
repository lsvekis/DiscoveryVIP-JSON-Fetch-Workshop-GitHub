export async function exercise(input) {
  const query = new URLSearchParams({ mode: "search", q: "" });
  const response = await fetch("api/demo.php?" + query);
  return (await response.json()).items.map(p => p.title);
}
