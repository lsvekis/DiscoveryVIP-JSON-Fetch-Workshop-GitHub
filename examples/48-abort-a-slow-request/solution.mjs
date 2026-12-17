export async function exercise(input) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10);
  try {
    await fetch("api/demo.php?mode=delay&ms=200", { signal: controller.signal });
    return "Loaded";
  } catch (error) { return error.name; }
  finally { clearTimeout(timer); }
}
