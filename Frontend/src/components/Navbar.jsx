import { NavLink } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import { Brand, Icon } from "./UI";

export default function Navbar() {
  const { logout } = useAuth();
  return (
    <header className="topbar staff-bar">
      <a className="staff-skip" href="#workspace">Skip to content</a>
      <div className="container-wide split">
        <Brand to="/dashboard" />
        <nav aria-label="Dashboard">
          <NavLink to="/dashboard" end><Icon name="book" size={18} /> Menu</NavLink>
          <NavLink to="/dashboard/order"><Icon name="receipt" size={18} /> Orders</NavLink>
        </nav>
        <button className="pill staff-logout" aria-label="Log out" title="Log out" onClick={logout}>
          <Icon name="logout" size={18} /> <span>Log out</span>
        </button>
      </div>
    </header>
  );
}
