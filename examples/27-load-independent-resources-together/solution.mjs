export async function exercise(input) {
  const [person, settings] = await Promise.all(input.urls.map(async url => {
    const response = await fetch(url);
    return response.json();
  }));
  return person.name + " / " + settings.currency;
}
