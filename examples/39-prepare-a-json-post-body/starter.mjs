export async function exercise(input) {
  const request = new Request("https://example.com/demo", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: String(input.record)
  });
  return { method: request.method, body: await request.text() };
}
