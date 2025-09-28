import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProductList from "./components/ProductList";
import CartDrawer from "./components/CartDrawer";

const App = () => {
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.products.map((item) => ({
          id: item.id,
          name: item.title,
          category: item.category,
          price: Math.round(item.price),
          image: item.images[0],
        }));
        setProducts(formatted);
      });
  }, []);

  const addToCart = (product) => setCartItems([...cartItems, product]);
  const removeFromCart = (index) =>
    setCartItems(cartItems.filter((_, i) => i !== index));

  return (
    <div className="flex flex-col min-h-screen">
      <Header
        cartCount={cartItems.length}
        onCartClick={() => setIsCartOpen(true)}
      />

      <main className="flex-1 bg-gray-50">
        <div className="container mx-auto p-6 max-w-7xl">
          <ProductList products={products} addToCart={addToCart} />
        </div>
      </main>

      <Footer />

      {/* Slide-Out Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        removeFromCart={removeFromCart}
      />
    </div>
  );
};

export default App;
