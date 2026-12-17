export async function exercise(input) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const response = await fetch("api/demo.php?mode=retry&attempt=" + attempt);
    if (response.ok) return (await response.json()).message;
    if (response.status !== 503) throw Error("HTTP " + response.status);
  }
  return "Unavailable";
}
