export async function exercise(input) {
  const response = await fetch("api/demo.php?mode=status&code=503");
  if (!response.ok) return { source: "cache", items: input.cached };
  return { source: "network", items: await response.json() };
}
