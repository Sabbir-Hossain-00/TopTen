// app/products/[id]/page.jsx

import { ObjectId } from "mongodb";
import dbConnect from "@/lib/dbConnect";

export default async function ProductDetails({ params }) {
  const { id } = params;

  // fetch product details
  const productCollection = dbConnect("products");
  const product = await productCollection.findOne({ _id: new ObjectId(id) });

  if (!product) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <h1 className="text-2xl font-semibold text-gray-600">
          Product not found 
        </h1>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Product Image */}
        <div className="flex justify-center">
          <img
            src={product.image || "/placeholder.png"}
            alt={product.name}
            className="rounded-2xl shadow-lg w-full max-w-md object-cover"
          />
        </div>

        {/* Product Info */}
        <div className="flex flex-col justify-center space-y-6">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
            {product.name}
          </h1>

          <p className="text-gray-600 leading-relaxed">
            {product.description}
          </p>

          <div className="flex items-center space-x-3">
            <span className="text-2xl font-semibold text-amber-500">
              ${product.price}
            </span>
            {product.oldPrice && (
              <span className="text-lg text-gray-400 line-through">
                ${product.oldPrice}
              </span>
            )}
          </div>

          {/* Buttons */}
          <div className="flex space-x-4">
            <button className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white font-medium rounded-xl shadow-md transition duration-300">
              Add to Cart
            </button>
            <button className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-xl shadow-md transition duration-300">
              Buy Now
            </button>
          </div>

          {/* Extra details */}
          <div className="mt-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-2">
              Specifications
            </h2>
            <ul className="list-disc list-inside text-gray-600 space-y-1">
              <li>Category: {product.category || "N/A"}</li>
              <li>Stock: {product.stock > 0 ? "Available" : "Out of stock"}</li>
              <li>SKU: {product.sku || "N/A"}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
