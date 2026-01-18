import Link from "next/link";

const products: Record<string, { name: string; price: number; description: string; image: string }> = {
  "1": { name: "Benji 3D", price: 15, description: "Limited edition figure with rarity.", image: "🐻" },
  "2": { name: "Fresh Flowers", price: 12, description: "Send flowers without an address.", image: "🌸" },
  "3": { name: "Compliment by Benji", price: 2, description: "Benji says your message with an animation.", image: "💬" },
  "4": { name: "Physical Envelope", price: 14, description: "Stickers, postcards, or small gifts in the mail.", image: "✉️" },
};

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = products[id];
  if (!product) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <p className="text-amber-800">Product not found.</p>
        <Link href="/shop" className="mt-4 inline-block text-amber-600 hover:underline">← Back to shop</Link>
      </div>
    );
  }
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <Link href="/shop" className="mb-6 inline-block text-amber-600 hover:underline">← Back to shop</Link>
      <div className="card-warm flex flex-col items-center text-center md:flex-row md:items-start md:text-left">
        <div className="mb-6 text-8xl md:mr-8"> {product.image}</div>
        <div>
          <h1 className="text-2xl font-bold text-amber-900">{product.name}</h1>
          <p className="mt-2 text-amber-800">{product.description}</p>
          <p className="mt-4 text-xl font-semibold text-amber-700">${product.price}.00</p>
          <button type="button" className="btn-honey mt-6">Buy Now (sample)</button>
        </div>
      </div>
    </div>
  );
}
