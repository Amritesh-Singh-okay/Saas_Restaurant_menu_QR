import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiFetch } from "../services/api";
import { useAuth } from "../context/useAuth";
import { useToast } from "../context/useToast";
import { Brand, Icon, Notice, Rays } from "../components/UI";
import "./account.css";

export default function Account({ register = false }) {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();
  const toast = useToast();

  async function submit(event) {
    event.preventDefault();
    if (loading) return;
    const values = Object.fromEntries(new FormData(event.currentTarget));
    if (register) {
      values.name = values.name.trim();
      if (!values.name) {
        event.currentTarget.elements.name.focus();
        return setError("Enter your restaurant name.");
      }
      if (!/^(?=.*\d).{8,12}$/.test(values.password)) {
        event.currentTarget.elements.password.focus();
        return setError("Use 8–12 characters with at least one number.");
      }
    }
    setError("");
    setLoading(true);
    try {
      const data = await apiFetch(register ? "/api/auth/register" : "/api/auth/login", {
        method: "POST", body: JSON.stringify(values),
      });
      if (register) {
        toast.success("Account created. Log in to start your menu.");
        navigate("/login");
      } else {
        login(data.token);
        navigate("/dashboard");
      }
    } catch (err) {
      setError(err instanceof TypeError ? "We couldn’t connect. Check your connection and try again." : err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="account">
      <header className="topbar">
        <div className="container-wide split">
          <Brand to="/" />
          <Link className="pill demo-link" to="/menu/demo"><Icon name="book" size={18} /> Demo menu</Link>
        </div>
      </header>
      <main className="account-side paper">
        <div className="account-art" aria-hidden="true" />
        <section className="account-panel">
          <p className="account-label"><Icon name="shop" size={18} /> Restaurant staff</p>
          <h1>{register ? "Create account" : "Welcome back"}<Rays /></h1>
          <p className="intro">{register ? "Set up a digital menu for your restaurant." : "Log in to manage your menu and orders."}</p>
          <form onSubmit={submit} className="stack" onChange={() => setError("")}>
            <Notice>{error}</Notice>
            {register && (
              <div>
                <label htmlFor="name">Restaurant name</label>
                <div className="field">
                  <Icon name="shop" />
                  <input id="name" name="name" required autoComplete="organization" placeholder="Your restaurant" />
                </div>
              </div>
            )}
            <div>
              <label htmlFor="email">Email address</label>
              <div className="field">
                <Icon name="mail" />
                <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@restaurant.com" />
              </div>
            </div>
            <div>
              <label htmlFor="password">Password</label>
              <div className="field">
                <Icon name="lock" />
                <input type={showPassword ? "text" : "password"} id="password" name="password" required
                  placeholder={register ? "Create a password" : "Enter your password"}
                  autoComplete={register ? "new-password" : "current-password"}
                  aria-describedby={register ? "password-help" : undefined} />
                <button className="icon-button" type="button" onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}>
                  <Icon name={showPassword ? "hidden" : "eye"} />
                </button>
              </div>
              {register && <small id="password-help">Use 8–12 characters with at least one number.</small>}
            </div>
            <button className="btn" disabled={loading}>
              {loading ? "Please wait…" : register ? "Create account" : "Log in"}
              <Icon name="arrow" />
            </button>
          </form>
          <p className="account-switch">
            {register ? "Already have an account? " : "Don’t have an account? "}
            <Link className="text-link" to={register ? "/login" : "/register"}>{register ? "Log in" : "Create account"}</Link>
          </p>
        </section>
      </main>
      <footer><Icon name="qr" size={19} /> Dining here? Scan the QR code at your table.</footer>
    </div>
  );
}
