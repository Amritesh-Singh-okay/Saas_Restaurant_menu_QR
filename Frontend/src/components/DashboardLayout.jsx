import Navbar from "./Navbar";
import { Icon, Rays } from "./UI";
import { useAuth } from "../context/useAuth";
import "../pages/Dashboard/dashboard.css";

export default function DashboardLayout({ title, actions, children }) {
  const { user } = useAuth();
  return (
    <>
      <Navbar />
      <main className="container-wide dashboard" id="workspace">
        <header className="split staff-heading">
          <div>
            <p><Icon name="shop" size={18} />{user.name || "Restaurant"}</p>
            <h1>{title}<Rays /></h1>
          </div>
          <div className="staff-actions">{actions}</div>
        </header>
        {children}
      </main>
    </>
  );
}
