import { useState } from "react";
import ProductListDisplay from "./ProductListDisplay";
import CartDisplay from "./CartDisplay";

function ShoppingFunc() {
  const products = [
    {id: 1, name: "Set non-lego Ninjago: Rồng thiêng trỗi dậy", price: 700000},
    {id: 2, name: "Songoku Figure Bandai", price: 14000000},
    {id: 3, name: "Túi mù lego minifigure", price: 20000},
  ];

  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div>
        <h3>Sản phẩm</h3>
        <ProductListDisplay products={products} onAddToCart={addToCart} />
        <CartDisplay cart={cart} />
    </div>
  );
}

export default ShoppingFunc;
