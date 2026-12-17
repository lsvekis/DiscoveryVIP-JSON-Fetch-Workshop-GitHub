export async function exercise(input) {
  const [orders, products] = await Promise.all(input.urls.map(async url => (await fetch(url)).json()));
  return orders.map(order => ({
    order: order.id,
    title: products.find(p => p.id === order.productId)?.title ?? "Unknown"
  }));
}
