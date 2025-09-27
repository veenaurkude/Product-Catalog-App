import React from "react";

const ProductCard = ({ product, addToCart }) => {
  return (
    <div className="border rounded p-4 shadow hover:shadow-lg transition">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-40 object-contain mb-2"
      />
      <h2 className="font-bold text-lg">{product.name}</h2>
      <p className="text-gray-600 capitalize">{product.category}</p>
      <p className="font-semibold">₹{product.price}</p>
      <button
        onClick={() => addToCart(product)}
        className="mt-2 bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;

