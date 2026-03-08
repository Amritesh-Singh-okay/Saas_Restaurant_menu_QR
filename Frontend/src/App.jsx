import { Routes, Route } from "react-router-dom"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Dashboard from "./pages/Dashboard/Dashboard"
import ProtectedRoute from "./components/ProtectedRoute"
import PublicMenu from "./pages/public/PublicMenu"


function App() {

  
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      } />
      <Route path="/menu/:restaurantId" element={<PublicMenu/>} />
    </Routes>
  )
}

export default App
