export async function exercise(input) {
  const headers = new Headers({ Accept: "text/html" });
  const response = await fetch(input.url, { headers });
  return headers.get("accept") + " / " + response.status;
}
