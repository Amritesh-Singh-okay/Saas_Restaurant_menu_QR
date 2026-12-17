import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import { ToastProvider } from "./context/ToastContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard/Dashboard";
import Orders from "./pages/Dashboard/Orders";
import PublicMenu from "./pages/public/PublicMenu";
import Cart from "./pages/public/Cart";
import NotFound from "./pages/NotFound";

const titles = {
  "/": "Demo menu",
  "/menu/demo": "Demo menu",
  "/cart": "Your cart",
  "/login": "Staff login",
  "/register": "Create account",
  "/dashboard": "Menu manager",
  "/dashboard/order": "Kitchen orders",
};

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = (titles[pathname] || (pathname.startsWith("/menu/") ? "Menu" : "Page not found")) + " · DineQR";
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <ToastProvider>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<CartProvider preview><PublicMenu /></CartProvider>} />
          <Route path="/menu/:restaurantId" element={<CartProvider><PublicMenu /></CartProvider>} />
          <Route path="/cart" element={<CartProvider><Cart /></CartProvider>} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/dashboard/order" element={<ProtectedRoute><Orders /></ProtectedRoute>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Analytics />
      </AuthProvider>
    </ToastProvider>
  );
}
