export async function exercise(input) {
  const results = await Promise.allSettled(input.urls.map(async url => {
    const response = await fetch(url);
    if (!response.ok) throw Error("HTTP " + response.status);
    return (await response.json()).name;
  }));
  return results.filter(r => r.status === "fulfilled").map(r => r.value);
}
