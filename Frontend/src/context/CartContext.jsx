import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { CartContext } from "./useCart";

// A scanned menu and its checkout share a basket, even across a page refresh.
// The preview and every real restaurant keep independent baskets.
export function CartProvider({ children, preview = false }) {
  const params = useParams();
  const [search] = useSearchParams();
  const restaurantId = preview ? "demo" : params.restaurantId || search.get("restaurant") || sessionStorage.getItem("activeMenu");
  return <Basket key={restaurantId} restaurantId={restaurantId}>{children}</Basket>;
}

function Basket({ restaurantId, children }) {
  const storageKey = restaurantId ? "cart:" + restaurantId : "cart";
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem(storageKey) || "[]"));

  useEffect(() => {
    if (restaurantId) sessionStorage.setItem("activeMenu", restaurantId);
    localStorage.setItem(storageKey, JSON.stringify(cart));
  }, [cart, restaurantId, storageKey]);

  function add(item) {
    const menuId = item.menuId || item._id;
    setCart(previous => previous.some(row => row.menuId === menuId)
      ? previous.map(row => row.menuId === menuId ? { ...row, quantity: row.quantity + 1 } : row)
      : [...previous, { menuId, name: item.name, price: item.price, category: item.category, quantity: 1 }]
    );
  }

  function decrease(menuId) {
    setCart(previous => previous
      .map(row => row.menuId === menuId ? { ...row, quantity: row.quantity - 1 } : row)
      .filter(row => row.quantity > 0));
  }

  const count = cart.reduce((sum, row) => sum + row.quantity, 0);
  const total = cart.reduce((sum, row) => sum + row.price * row.quantity, 0);
  const menuPath = restaurantId ? "/menu/" + encodeURIComponent(restaurantId) : null;
  const cartPath = "/cart?restaurant=" + encodeURIComponent(restaurantId);
  return (
    <CartContext.Provider value={{
      restaurantId, menuPath, cartPath, demo: restaurantId === "demo",
      cart, add, decrease, clearCart: () => setCart([]), count, total,
    }}>
      {children}
    </CartContext.Provider>
  );
}
