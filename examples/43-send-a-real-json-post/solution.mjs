export async function exercise(input) {
  const response = await fetch("api/demo.php?mode=echo", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input)
  });
  const data = await response.json();
  return { method: data.method, title: data.received.title };
}
