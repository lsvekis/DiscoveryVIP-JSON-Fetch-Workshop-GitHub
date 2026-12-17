export async function exercise(input) {
  const response = await fetch("api/demo.php?mode=validate", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input)
  });
  const data = await response.json();
  return response.ok ? "Valid" : data.error;
}
