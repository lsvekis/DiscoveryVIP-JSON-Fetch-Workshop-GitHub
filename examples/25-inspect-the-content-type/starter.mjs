export async function exercise(input) {
  const response = await fetch(input.url);
  return (response.headers.get("content-type") || "").includes("text/html");
}
