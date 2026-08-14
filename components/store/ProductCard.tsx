"use client";

import { useCart } from "@/lib/cart-context";
import { useState } from "react";

type Product = {
  id: string;
  name: string;
  price: number;
  stock: number;
};

// Real product photos matched by name. Add more entries here if you add more products.
const productImages: Record<string, string> = {
  Sneakers: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&q=80",
  "Summer Dress": "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=500&q=80",
  "Denim Jacket": "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80",
  "Classic Cotton T-Shirt": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80",
  "Wool Scarf": "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=500&q=80",
  Sunglasses: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80",
};

const fallbackImage =
  "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=500&q=80";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const imageUrl = productImages[product.name] || fallbackImage;

  const handleAdd = () => {
    addToCart({ id: product.id, name: product.name, price: product.price });
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  const outOfStock = product.stock <= 0;

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden flex flex-col">
      <img src={imageUrl} alt={product.name} className="w-full h-48 object-cover" />
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-gray-900">{product.name}</h3>
        <p className="text-sm text-gray-500 mt-1">
          {outOfStock ? "Out of stock" : `${product.stock} in stock`}
        </p>
        <div className="mt-auto pt-4 flex items-center justify-between">
          <span className="text-lg font-bold text-teal-600">
            ${product.price.toFixed(2)}
          </span>
          <button
            onClick={handleAdd}
            disabled={outOfStock}
            className={`px-4 py-2 rounded-md text-sm font-semibold transition ${
              outOfStock
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : added
                ? "bg-teal-700 text-white"
                : "bg-teal-600 text-white hover:bg-teal-700"
            }`}
          >
            {added ? "Added ✓" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}