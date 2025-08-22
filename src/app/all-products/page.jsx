"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function AllProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();
        if (data.success) {
          setProducts(data.products);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="container px-3 mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">All Products</h2>
      <div className="space-y-3 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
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
    </div>
  );
}
