import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/useCart";
import { apiFetch } from "../../services/api";
import { DishArt, Icon, Notice, Rays } from "../../components/UI";
import { money } from "../../components/format";
import { GuestHeader, Quantity } from "./GuestUI";
import "./cart.css";

function CartResult({ pickup }) {
  const { demo, menuPath } = useCart();
  const heading = useRef(null);

  useEffect(() => {
    heading.current.focus();
  }, []);

  return (
    <section className="cart-slip cart-result">
      <DishArt item={pickup?.dish} index={pickup ? undefined : 0} />
      <h1 ref={heading} tabIndex={-1} aria-describedby="cart-message">
        {pickup ? (demo ? "Demo complete!" : "Order placed!") : "Your cart is empty"}
      </h1>
      <div id="cart-message">
        {pickup ? (
          <>
            <div className="cart-pickup">
              {demo ? "Sample pickup number" : "Pickup number"}
              <strong>#{pickup.number}</strong>
            </div>
            <p>{demo ? "This was a preview. Nothing was sent to the kitchen." : "Listen for your number at the counter."}</p>
          </>
        ) : (
          <p>{menuPath ? "Find something delicious on the menu." : "Scan your restaurant’s QR code to open the menu."}</p>
        )}
      </div>
      {menuPath && (
        <Link className="btn" to={menuPath} replace>
          {pickup ? "Back to menu" : "Browse menu"} <Icon name="arrow" />
        </Link>
      )}
    </section>
  );
}

export default function Cart() {
  const { cart, clearCart, count, total, demo, restaurantId, menuPath } = useCart();
  const [pickup, setPickup] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleOrder(event) {
    event.preventDefault();
    if (loading || !cart.length) return;
    setLoading(true);
    setError("");
    const customerName = event.currentTarget.elements.customerName.value.trim() || "Guest";
    try {
      const data = demo ? { orderNumber: "D01" } : await apiFetch("/api/orders", {
        method: "POST",
        body: JSON.stringify({
          customerName,
          items: cart.map(({ menuId, quantity }) => ({ menuId, quantity })),
        }),
      });
      setPickup({ number: data.orderNumber, dish: cart[0] });
      clearCart();
      if (!demo) localStorage.setItem("lastOrder:" + restaurantId, JSON.stringify({
        orderNumber: data.orderNumber, time: Date.now(),
      }));
    } catch (err) {
      setError(err.message || "Order failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <GuestHeader checkout />
      <main className="container-wide cart-page">
        {pickup || !cart.length ? (
          <CartResult pickup={pickup} />
        ) : (
          <div className="cart-review">
            <section className="cart-list" aria-labelledby="cart-title">
              <h1 id="cart-title">Your cart<Rays /></h1>
              {cart.map(item => (
                <article className="cart-row" key={item.menuId}>
                  <DishArt item={item} />
                  <div className="cart-item-info">
                    <h2>{item.name}</h2>
                    <small>{money(item.price)} each</small>
                  </div>
                  <Quantity item={item} disabled={loading} />
                  <strong>{money(item.price * item.quantity)}</strong>
                </article>
              ))}
              {menuPath && (
                <Link className="text-link" to={menuPath} replace><Icon name="plus" size={18} /> Add more dishes</Link>
              )}
            </section>
            <form onSubmit={handleOrder} className="cart-slip cart-checkout stack" aria-labelledby="checkout-title">
              <h2 id="checkout-title"><Icon name="shop" size={26} /> Counter pickup</h2>
              <div>
                <label htmlFor="customerName">Pickup name <small>(optional)</small></label>
                <div className="field">
                  <Icon name="user" />
                  <input id="customerName" name="customerName" autoComplete="given-name" placeholder="Enter your name" disabled={loading} />
                </div>
              </div>
              <div className="cart-total split" aria-live="polite" aria-atomic="true">
                <span>Total <small>({count} {count === 1 ? "item" : "items"})</small></span>
                <strong>{money(total)}</strong>
              </div>
              <Notice>{error}</Notice>
              <button className="btn" disabled={loading}>
                {loading ? "Placing order…" : demo ? "Try demo checkout" : "Place order"}<Icon name="arrow" />
              </button>
              {demo && <p>This is a demo. No order will be sent to the kitchen.</p>}
            </form>
          </div>
        )}
      </main>
    </>
  );
}
