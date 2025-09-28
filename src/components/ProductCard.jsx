import React from "react";

const ProductCard = ({ product, addToCart }) => {
  return (
    <div className="border rounded-xl p-4 shadow-sm hover:shadow-lg hover:scale-105 transition transform bg-white">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-40 object-contain mb-3"
      />
      <h2 className="font-semibold text-lg mb-1 truncate text-center">
        {product.name}
      </h2>
      <div className="flex justify-between mx-2">
        <p className="text-gray-500 text-sm capitalize">{product.category}</p>
        <p className="font-bold text-emerald-600 mb-2">₹{product.price}</p>
      </div>

      <button
        onClick={() => addToCart(product)}
        className="w-full bg-emerald-600 text-white py-2 rounded-lg hover:bg-emerald-700"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
