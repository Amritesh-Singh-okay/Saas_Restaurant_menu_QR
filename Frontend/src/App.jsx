import { Routes, Route } from "react-router-dom"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Dashboard from "./pages/Dashboard/Dashboard"
import ProtectedRoute from "./components/ProtectedRoute"
import PublicMenu from "./pages/public/PublicMenu"
import Order from "./pages/Dashboard/Orders"
import Cart from "./pages/public/Cart"
import NotFound from "./pages/NotFound"

import { AuthProvider } from "./context/AuthContext"
import { ToastProvider } from "./context/ToastContext"

import { Analytics } from "@vercel/analytics/react"


function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="/dashboard/order" element={
            <ProtectedRoute>
              <Order/>
            </ProtectedRoute>
          } />
          <Route path="/menu/:restaurantId" element={<PublicMenu/>} />
          <Route path="/cart" element={<Cart />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Analytics />
      </AuthProvider>
    </ToastProvider>
  )
}

export default App
