import { Link } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import { Brand, DishArt, Icon } from "../components/UI";

export default function NotFound() {
  const { isAuthenticated } = useAuth();
  const restaurant = sessionStorage.getItem("activeMenu");
  const menu = restaurant ? "/menu/" + encodeURIComponent(restaurant) : "/";

  return (
    <main className="not-found">
      <Brand to="/" />
      <section className="paper empty">
        <div className="missing-page" aria-hidden="true">4<DishArt index={0} />4</div>
        <h1>Page not found</h1>
        <p>Check the link or scan the restaurant’s QR code again to open the menu.</p>
        <Link className="btn" to={menu}>
          <Icon name="back" />{restaurant ? "Back to menu" : "View demo menu"}
        </Link>
        <Link className="text-link" to={isAuthenticated ? "/dashboard" : "/login"}>
          {isAuthenticated ? "Go to dashboard" : "Staff login"}
        </Link>
      </section>
    </main>
  );
}
