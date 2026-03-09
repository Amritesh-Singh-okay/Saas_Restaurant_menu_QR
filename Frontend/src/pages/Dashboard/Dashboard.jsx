import { useEffect, useState } from "react"
import { useNavigate } from 'react-router-dom';
import MenuList from "./MenuList";
import AddMenuItemForm from "./AddMenuItemForm";
import EditMenuItemForm from "./EditMenuItemForm";
import { jwtDecode } from "jwt-decode"
import QRCode from "react-qr-code"

const Dashboard = () => {
  const navigate = useNavigate()
  const [menu, setMenu] = useState([])
  const [editingItem, setEditingItem] = useState(null)

  const token = localStorage.getItem("token")
  let decoded = { id: "" }
  if (token) {
    try {
      decoded = jwtDecode(token)
    } catch(e) {}
  }

  function updateMenuItem(updatedItem) {
    setMenu(perv =>
      perv.map(item => (
        item._id === updatedItem._id ? updatedItem : item
      ))
    )
  }

  function addMenuItems(newItem) {
    setMenu(prev => [...prev, newItem])
  }
  const deleteMenuItem = async (id) => {
    let res
    try {
      res = await fetch(`http://localhost:5000/api/menu/deleteMenuItem/${id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
      })
      if (res.ok) {
        console.log("tjis ran");
        setMenu(prev => prev.filter(item => item._id !== id))
      }
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    const fetchdata = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/menu`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
        })
        if (!res.ok) {
          return navigate('/');
        }
        const data = await res.json()
        setMenu(data)
      } catch (error) {
        console.error("Fetch failed", error);
      }
    }
    fetchdata()
  }, [navigate])

  return (
    <div className="min-h-screen bg-[#40513B] py-10 px-4 flex flex-col items-center">
      <div className="w-full max-w-7xl flex flex-col lg:flex-row gap-8 items-stretch">
        
        {/* Left Side: Explore Menu */}
        <div className="w-full lg:w-2/3 bg-[#628141] rounded-xl shadow-lg border border-[#E5D9B6]/10 flex flex-col">
          <MenuList menu={menu} deleteMenuItem={deleteMenuItem} setEditingItem={setEditingItem} />
        </div>
        
        {/* Right Side: Add Item and QR Code */}
        <div className="w-full lg:w-1/3 flex flex-col gap-8 flex-1">
          {/* Add Item Box */}
          <div className="flex-1 bg-[#628141] rounded-xl shadow-lg border border-[#E5D9B6]/10 flex flex-col">
             <AddMenuItemForm addMenuItems={addMenuItems} />
          </div>
          
          {/* QR Code Box */}
          <div className="flex-1 bg-[#628141] p-6 rounded-xl shadow-lg border border-[#E5D9B6]/10 flex flex-col items-center justify-center">
             <h3 className="text-xl font-bold text-[#E5D9B6] mb-4">Menu QR Code</h3>
             <div className="p-4 bg-[#E5D9B6] rounded-xl inline-block" >
                 <QRCode value={`http://localhost:5173/menu/${decoded.id}`} size={180} fgColor="#40513B" bgColor="#E5D9B6" />
             </div>
             <p className="text-[#E5D9B6]/70 text-sm mt-4 text-center">Customers can scan this to view your menu</p>
          </div>
        </div>

      </div>
      
      {editingItem && (<EditMenuItemForm
        item={editingItem}
        close={setEditingItem}
        updatedItem={updateMenuItem}
      />)}
    </div>
  )
}

export default Dashboard
