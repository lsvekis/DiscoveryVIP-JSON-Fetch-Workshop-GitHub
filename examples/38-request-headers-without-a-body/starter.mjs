export async function exercise(input) {
  const response = await fetch(input.url, { method: "GET" });
  return { status: response.status, body: await response.text() };
}
