import { useEffect, useState } from "react";
import CardList from "./CardList";
import "./css/CardApp.css";

export default function CardApp() {
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  );

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    const handler = (e) => {
      const product = e.detail;

      setCart(prev => {
        const found = prev.find(i => i.id === product.id);
        if (found) {
          return prev.map(i =>
            i.id === product.id
              ? { ...i, qty: i.qty + 1 }
              : i
          );
        }
        return [...prev, { ...product, qty: 1 }];
      });
    };

    window.addEventListener("add-to-cart", handler);
    return () =>
      window.removeEventListener("add-to-cart", handler);
  }, []);

  return <CardList cart={cart} setCart={setCart} />;
}
