export async function exercise(input) {
  try {
    const response = await fetch(input.url);
    if (!response.ok) throw Error("HTTP " + response.status);
    return "Loaded";
  } catch (error) { return error.message; }
}
