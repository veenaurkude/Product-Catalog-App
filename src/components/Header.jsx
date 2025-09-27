// import React from "react";

// const Header = ({ cartCount }) => {
//   return (
//     <header className="bg-blue-600 text-white p-4 flex justify-between items-center">
//       <h1 className="text-xl font-bold">Product Catalog App</h1>
//       <div className="space-x-4">
//         <button className="bg-white text-blue-600 px-4 py-1 rounded">Login</button>
//         <span>Cart: {cartCount}</span>
//       </div>
//     </header>
//   );
// };

// export default Header;


// Header.jsx
import React from "react";

const Header = ({ cartCount, onCartClick }) => {
  return (
    <header className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">🛍️ Product Catalog App</h1>
      <div className="flex items-center gap-4">
        <button className="bg-white text-blue-600 px-4 py-1 rounded">
          Login
        </button>
        <button
          onClick={onCartClick}
          className="relative bg-yellow-500 px-4 py-1 rounded hover:bg-yellow-600"
        >
          Cart
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs px-2 py-0.5 rounded-full">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;
