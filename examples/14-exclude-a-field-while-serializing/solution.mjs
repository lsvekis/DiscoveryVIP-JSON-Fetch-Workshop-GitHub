export async function exercise(input) {
  return JSON.stringify(input, (key, value) => key === "token" ? undefined : value);
}
