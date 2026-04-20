// import React, { createContext, useState, useEffect } from "react";

// export const CartContext = createContext();

// const CartProvider = ({ children }) => {

//   const [cartItems, setCartItems] = useState(() => {
//     const saved = localStorage.getItem("cartItems");
//     return saved ? JSON.parse(saved) : [];
//   });

//   useEffect(() => {
//     localStorage.setItem("cartItems", JSON.stringify(cartItems));
//   }, [cartItems]);

//   // ➕ ADD TO CART
//   const addToCart = (product) => {
//     setCartItems([...cartItems, product]);
//   };

//   // ❌ DELETE SINGLE ITEM
//   const deleteItem = (index) => {
//     const updatedCart = cartItems.filter((_, i) => i !== index);
//     setCartItems(updatedCart);
//   };

//   // 🧹 CLEAR ALL CART
//   const clearCart = () => {
//     setCartItems([]);
//   };

//   return (
//     <CartContext.Provider value={{
//       cartItems,
//       addToCart,
//       deleteItem,
//       clearCart
//     }}>
//       {children}
//     </CartContext.Provider>
//   );
// };

// export default CartProvider;


import React, { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

const CartProvider = ({ children }) => {

  // ✅ Load from localStorage initially
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // ✅ Save to localStorage whenever cart changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // ✅ ADD TO CART
  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);

      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + product.qty }
            : item
        );
      } else {
        return [...prev, { ...product }];
      }
    });
  };

  // ✅ UPDATE QTY
  const updateQty = (id, qty) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, qty: qty < 1 ? 1 : qty }
          : item
      )
    );
  };

  // ✅ DELETE ITEM
  const deleteItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  // ✅ CLEAR CART
  const clearCart = () => {
    setCartItems([]);
  };
const [isCartOpen, setIsCartOpen] = useState(false);

const openCart = () => setIsCartOpen(true);
const closeCart = () => setIsCartOpen(false);
  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, updateQty, deleteItem, clearCart, isCartOpen,  openCart,  closeCart}}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;