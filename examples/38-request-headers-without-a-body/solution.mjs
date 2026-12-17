export async function exercise(input) {
  const response = await fetch(input.url, { method: "HEAD" });
  return { status: response.status, body: await response.text() };
}
