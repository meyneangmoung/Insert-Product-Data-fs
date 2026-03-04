

export default async function ProductDetail({
  params,
}: {
  params: { id: string }
}) {
  let product;

  try {
    product = await getProduct(params.id);
  } catch (err) {
    return <p>Failed to load product.</p>;
  }

  return (
    <div className="pt-20">
      <h1 className="text-2xl font-bold">{product.title}</h1>
      <p>${product.price}</p>
      <p>{product.description}</p>
    </div>
  );
}