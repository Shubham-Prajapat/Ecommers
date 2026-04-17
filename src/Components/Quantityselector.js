import React, { useState } from "react";

const QuantitySelector = () => {
  const [quantity, setQuantity] = useState(1);

  const increase = () => {
    setQuantity(quantity + 1);
  };

  const decrease = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <div style={{ display: "flex", gap: "10px", alignItems: "center", justifyContent: "center", marginTop: "5px"}}>
      <button onClick={decrease}>-</button>

      <span>{quantity}</span>

      <button onClick={increase}>+</button>
    </div>
  );
};

export default QuantitySelector;