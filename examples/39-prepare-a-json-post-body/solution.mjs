export async function exercise(input) {
  const request = new Request("https://example.com/demo", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input.record)
  });
  return { method: request.method, body: await request.text() };
}
