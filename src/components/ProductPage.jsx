import React, { useState } from "react";
import { FaTrash, FaRegHeart, FaUser } from "react-icons/fa";
import { getProducts } from "../services/productService";
import Footer from "./Footer";

export default function ProductPage() {
  const [products, setProducts] = useState(getProducts());

  const increaseQty = (id) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, quantity: p.quantity + 1 } : p)));
  };

  const decreaseQty = (id) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id && p.quantity > 1 ? { ...p, quantity: p.quantity - 1 } : p)),
    );
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <>
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6">
          <h2 className="text-lg font-semibold text-gray-700 text-center">Saved Products</h2>
          <div className="flex items-center gap-6 text-xl text-gray-700">
            <FaRegHeart className="cursor-pointer" />
            <FaUser className="cursor-pointer" />
          </div>
        </div>
      </div>
      <div className="bg-gray-50 py-10 min-h-screen">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow p-4 relative flex flex-col">
              <button
                onClick={() => deleteProduct(product.id)}
                className="absolute cursor-pointer top-3 right-3 w-8 h-8 flex items-center justify-center rounded bg-red-100 hover:bg-red-200 transition-colors"
                aria-label="Delete product"
              >
                <FaTrash className="text-red-500 text-sm" />
              </button>

              <div className="flex items-center mb-2">
                <img
                  src={product.image}
                  alt={product.name}
                  className="object-cover w-20 h-20 rounded-lg mr-4"
                />
                <div>
                  <span className="text-xs text-gray-500 tracking-wide block">
                    {product.category}
                  </span>
                  <h3 className="text-sm font-semibold text-gray-900 mb-2">{product.name}</h3>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => decreaseQty(product.id)}
                      className="w-7 h-7 cursor-pointer flex items-center justify-center border border-gray-300 rounded hover:bg-gray-200 transition-colors"
                    >
                      <span className="text-sm">−</span>
                    </button>
                    <span className="text-sm font-medium min-w-[20px] text-center">
                      {product.quantity}
                    </span>
                    <button
                      onClick={() => increaseQty(product.id)}
                      className="w-7 h-7 cursor-pointer flex items-center justify-center border border-gray-300 rounded hover:bg-gray-200 transition-colors"
                    >
                      <span className="text-sm">+</span>
                    </button>
                  </div>
                </div>
              </div>
              <button className="mt-auto cursor-pointer bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-3 px-4 rounded transition-colors">
                Add to cart
              </button>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
}
