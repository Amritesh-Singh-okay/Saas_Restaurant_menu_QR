import { useRef } from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { Brand, Icon } from "../../components/UI";
import { useAuth } from "../../context/useAuth";
import { useCart } from "../../context/useCart";
import "./guest.css";

export function GuestHeader({ checkout, favourites, onViewChange }) {
  const { demo, menuPath, cartPath, count } = useCart();
  const { isAuthenticated } = useAuth();

  return (
    <header className="topbar guest-bar">
      <div className="container-wide split">
        <Brand to={menuPath || "/"} />
        {!checkout && (
          <nav className="guest-tabs" aria-label="Browse">
            <button aria-pressed={!favourites} onClick={() => onViewChange(false)}>
              <Icon name="book" /> {demo ? "Demo menu" : "Menu"}
            </button>
            <button aria-pressed={favourites} onClick={() => onViewChange(!favourites)}
              aria-label="Favourites" title="Favourites">
              <Heart aria-hidden="true" size={20} fill={favourites ? "currentColor" : "none"} />
              <span>Favourites</span>
            </button>
          </nav>
        )}
        <nav className="guest-links" aria-label="Guest">
          {demo && (
            <Link to={isAuthenticated ? "/dashboard" : "/login"} className="staff-link"
              aria-label={isAuthenticated ? "Dashboard" : "Staff login"}>
              <Icon name="shop" size={19} />
              <span>{isAuthenticated ? "Dashboard" : "Staff login"}</span>
            </Link>
          )}
          {checkout ? (
            menuPath && <Link className="pill" to={menuPath}><Icon name="book" size={18} /> Menu</Link>
          ) : (
            <Link className="btn cart-link" to={cartPath} aria-label={"Cart, " + count + (count === 1 ? " item" : " items")}>
              <Icon name="bag" size={19} /> <span>Cart</span>
              <b key={count} aria-hidden="true">{count}</b>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}

export function Quantity({ item, disabled, featured }) {
  const { cart, add, decrease } = useCart();
  const id = item.menuId || item._id;
  const quantity = item.quantity || cart.find(row => row.menuId === id)?.quantity;
  // Keep the keyboard on this dish as the Add button and stepper replace each other.
  const moveFocus = useRef(false);
  function focusReplacement(button) {
    if (button && moveFocus.current) {
      button.focus({ preventScroll: true });
      moveFocus.current = false;
    }
  }
  if (!quantity) {
    return (
      <button className="add" ref={focusReplacement} onClick={event => {
        moveFocus.current = event.detail === 0;
        add(item);
      }}
        aria-label={"Add " + item.name + (featured ? " to cart" : "")}>
        {featured ? "Add to cart" : "Add"} <Icon name="plus" size={18} />
      </button>
    );
  }
  return (
    <div className="quantity" role="group" aria-label={item.name + " quantity"}>
      <button aria-label={"Decrease " + item.name} onClick={event => {
        moveFocus.current = quantity === 1 && event.detail === 0;
        decrease(id);
      }} disabled={disabled}><Icon name="minus" size={17} /></button>
      <output>{quantity}</output>
      <button ref={focusReplacement} aria-label={"Increase " + item.name} onClick={() => add(item)} disabled={disabled}><Icon name="plus" size={17} /></button>
    </div>
  );
}
