// components/ProductHighlights.jsx
import Link from "next/link";
import { ObjectId } from "mongodb";
import dbConnect from "@/lib/dbConnect";

export default async function ProductHighlights() {
  // connect to DB
  const productCollection = dbConnect("products");

  // fetch top 3 products (you can filter by category/featured flag if needed)
  const products = await productCollection
    .find({})
    .sort({ createdAt: -1 }) // newest first
    .limit(5)
    .toArray();

  return (
    <section className="container mx-auto px-4 py-16">
      {/* Section Header */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
          Product Highlights
        </h2>
        <p className="text-gray-500 mt-2">
          Discover our best-selling and most loved products
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 md:grid-cols-3 gap-8">
        {products.map((product) => (
          <div
            key={product._id.toString()}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden"
          >
            {/* Image */}
            <div className="h-56 overflow-hidden">
              <img
                src={product.image || "/placeholder.png"}
                alt={product.name}
                className="w-full h-full object-cover hover:scale-110 transition duration-500"
              />
            </div>

            {/* Info */}
            <div className="p-5">
              <h3 className="text-xl font-semibold text-gray-800">
                {product.name}
              </h3>
              <div className="flex items-center justify-between mt-4">
                <span className="text-lg font-bold text-amber-500">
                  ${product.price}
                </span>
                <Link
                  href={`/all-products/${product._id}`}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white text-sm rounded-lg shadow-md transition"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
