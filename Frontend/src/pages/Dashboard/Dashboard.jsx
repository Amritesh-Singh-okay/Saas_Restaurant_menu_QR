import { useEffect, useState } from "react"
import { useNavigate } from 'react-router-dom';
import MenuList from "./MenuList";
import AddMenuItemForm from "./AddMenuItemForm";
import EditMenuItemForm from "./EditMenuItemForm";
import QRCode from "react-qr-code"

import { apiFetch } from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
const APP_URL = import.meta.env.VITE_APP_URL

const Dashboard = () => {
  const navigate = useNavigate()
  const [menu, setMenu] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingItem, setEditingItem] = useState(null)
  const { user, logout } = useAuth()
  const toast = useToast()

  const decoded = user || { id: "" }

  function updateMenuItem(updatedItem) {
    setMenu(prev =>
      prev.map(item => (
        item._id === updatedItem._id ? updatedItem : item
      ))
    )
  }

  function addMenuItems(newItem) {
    setMenu(prev => [...prev, newItem])
  }
  const deleteMenuItem = async (id) => {
    try {
      await apiFetch(`/api/menu/deleteMenuItem/${id}`, {
        method: 'DELETE',
      });
      setMenu(prev => prev.filter(item => item._id !== id));
      toast.success("Menu item deleted");
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete menu item");
    }
  }

  useEffect(() => {
    const fetchdata = async () => {
      setLoading(true);
      try {
        const data = await apiFetch("/api/menu");
        setMenu(data);
      } catch (error) {
        console.error("Fetch failed", error);
        navigate('/');
      } finally {
        setLoading(false);
      }
    };
    fetchdata();
  }, [navigate]);

  return (
    <div className="min-h-screen bg-[#40513B] py-10 px-4 flex flex-col items-center">
      <div className="w-full max-w-7xl flex flex-col sm:flex-row gap-4 sm:gap-6 justify-between items-center mb-8 pb-6 border-b-[3px] border-[#2F3D2B]">
        <h1 className="text-4xl sm:text-5xl font-black text-[#E5D9B6] tracking-tight drop-shadow-[2px_2px_0px_#2F3D2B] uppercase text-center sm:text-left">Dashboard</h1>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button 
            onClick={() => navigate('/dashboard/order')}
            className="flex-1 sm:flex-none bg-[#E67E22] border-[3px] border-[#2F3D2B] shadow-[4px_4px_0px_#2F3D2B] text-[#2F3D2B] font-black py-2.5 px-6 rounded-xl hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#2F3D2B] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all flex items-center gap-2 uppercase tracking-wide justify-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 stroke-[3]" viewBox="0 0 20 20" fill="currentColor">
              <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
              <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
            </svg>
            View Orders
          </button>
          <button 
            onClick={logout}
            className="flex-1 sm:flex-none bg-[#e74c3c] border-[3px] border-[#2F3D2B] shadow-[4px_4px_0px_#2F3D2B] text-white font-black py-2.5 px-6 rounded-xl hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#2F3D2B] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all flex items-center gap-2 uppercase tracking-wide justify-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Logout
          </button>
        </div>
      </div>

      <div className="w-full max-w-7xl flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Left Side: Explore Menu */}
        <div className="w-full lg:w-2/3 bg-[#E5D9B6] rounded-xl border-[3px] border-[#2F3D2B] shadow-[8px_8px_0px_#2F3D2B] flex flex-col overflow-hidden">
          <MenuList menu={menu} loading={loading} deleteMenuItem={deleteMenuItem} setEditingItem={setEditingItem} />
        </div>
        
        {/* Right Side: Add Item and QR Code */}
        <div className="w-full lg:w-1/3 flex flex-col gap-8">
          {/* Add Item Box */}
          <div className="bg-[#E5D9B6] rounded-xl border-[3px] border-[#2F3D2B] shadow-[8px_8px_0px_#2F3D2B] flex flex-col justify-center overflow-hidden">
             <AddMenuItemForm addMenuItems={addMenuItems} />
          </div>
          
          {/* QR Code Box */}
          <div className="bg-[#E5D9B6] p-8 rounded-xl border-[3px] border-[#2F3D2B] shadow-[8px_8px_0px_#2F3D2B] flex flex-col items-center justify-center">
             <h3 className="text-xl font-black text-[#2F3D2B] mb-6 uppercase tracking-wider text-center">Menu QR Code</h3>
             <div className="p-4 bg-gradient-to-br from-[#628141] to-[#40513B] rounded-xl border-[3px] border-[#2F3D2B] inline-block shadow-[4px_4px_0px_#2F3D2B]" >
                 <QRCode value={`${APP_URL}/menu/${decoded.id}`} size={180} fgColor="#E5D9B6" bgColor="transparent" />
             </div>
             <p className="text-[#2F3D2B] font-bold text-sm mt-6 text-center tracking-wide">Customers scan this to view your menu</p>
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
