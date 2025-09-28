// Header.jsx
import React from "react";

const Header = ({ cartCount, onCartClick }) => {
  return (
    <header className="bg-slate-800 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <h1 className="text-xl font-bold">🛍️ Product Catalog</h1>
      <div className="flex items-center gap-4">
        <button className="bg-emerald-600 text-white px-4 py-1 rounded-lg hover:bg-emerald-700">
          Login
        </button>
        <button
          onClick={onCartClick}
          className="relative bg-slate-700 px-4 py-1 rounded-lg hover:bg-slate-600"
        >
          Cart
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-amber-500 text-white text-xs px-2 py-0.5 rounded-full">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;
