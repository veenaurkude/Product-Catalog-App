// CartDrawer.jsx
import React from "react";

const CartDrawer = ({ isOpen, onClose, cartItems, removeFromCart }) => {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div
      className={`fixed top-0 right-0 h-full w-80 bg-white shadow-lg transform transition-transform duration-300 z-50 ${
        isOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      {/* Header */}
      <div className="p-4 flex justify-between items-center border-b">
        <h2 className="text-xl font-bold">🛒 Cart</h2>
        <button onClick={onClose} className="text-gray-600 hover:text-black">
          ✕
        </button>
      </div>

      {/* Cart Items */}
      <div className="p-4 overflow-y-auto h-[calc(100%-200px)]">
        {cartItems.length === 0 ? (
          <p className="text-gray-500">Cart is empty</p>
        ) : (
          <ul className="space-y-3">
            {cartItems.map((item, i) => (
              <li
                key={i}
                className="flex justify-between items-center border-b pb-1"
              >
                <div>
                  <p className="text-sm font-medium">{item.name}</p>
                  <p className="text-gray-500 text-sm">₹{item.price}</p>
                </div>
                <button
                  onClick={() => removeFromCart(i)}
                  className="text-red-500 hover:text-red-700"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t">
        <div className="font-bold text-lg mb-2">
          Total: ₹{total.toLocaleString()}
        </div>
        <button
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
          disabled={cartItems.length === 0}
        >
          Checkout
        </button>
      </div>
    </div>
  );
};

export default CartDrawer;



// import React from "react";

// const Cart = ({ cartItems, removeFromCart }) => {
//   const total = cartItems.reduce((acc, item) => acc + item.price, 0);

//   return (
//     <div className="p-4 border rounded shadow mt-4">
//       <h2 className="text-lg font-bold mb-2">Cart Summary</h2>
//       {cartItems.length === 0 ? (
//         <p>Your cart is empty</p>
//       ) : (
//         <>
//           <ul>
//             {cartItems.map((item, index) => (
//               <li key={index} className="flex justify-between mb-1">
//                 <span>{item.name}</span>
//                 <span>
//                   ₹{item.price}{" "}
//                   <button
//                     className="text-red-500 ml-2"
//                     onClick={() => removeFromCart(index)}
//                   >
//                     Remove
//                   </button>
//                 </span>
//               </li>
//             ))}
//           </ul>
//           <p className="font-bold mt-2">Total: ₹{total}</p>
//         </>
//       )}
//     </div>
//   );
// };

// export default Cart;
