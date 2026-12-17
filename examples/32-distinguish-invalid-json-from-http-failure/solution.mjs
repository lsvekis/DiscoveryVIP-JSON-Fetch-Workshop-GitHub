export async function exercise(input) {
  try {
    const response = await fetch(input.url);
    if (!response.ok) return "HTTP error";
    return await response.json();
  } catch (error) {
    return error instanceof SyntaxError ? "Invalid JSON" : "Other error";
  }
}
