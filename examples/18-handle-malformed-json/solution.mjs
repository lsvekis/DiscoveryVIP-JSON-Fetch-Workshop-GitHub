export async function exercise(input) {
  try { return JSON.parse(input); }
  catch { return "Invalid JSON"; }
}
