export async function exercise(input) {
  const controller = new AbortController();
  controller.abort();
  try { await fetch(input.url, { signal: controller.signal }); return "Loaded"; }
  catch (error) { return error.name; }
}
