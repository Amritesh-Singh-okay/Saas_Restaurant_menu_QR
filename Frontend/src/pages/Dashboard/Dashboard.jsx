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
  const decoded = jwtDecode(token)
// const restaurantId = decoded.id


  function updateMenuItem(updatedItem){
    setMenu(perv =>
      perv.map(item=>(
        item._id === updatedItem._id?updatedItem:item
      ))
    )

  }

  function addMenuItems(newItem) {
    setMenu(prev => [...prev, newItem])
  }
  const deleteMenuItem = async (id) => {
    let res
    try {
      // const token = localStorage.getItem("token")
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
        // const token = localStorage.getItem("token")
        const res = await fetch(`http://localhost:5000/api/menu`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
        })
        if (!res.ok) {
          // localStorage.removeItem("token")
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
    <div>
      <AddMenuItemForm addMenuItems={addMenuItems} />
      <MenuList menu={menu} deleteMenuItem={deleteMenuItem} setEditingItem={setEditingItem} />
      {editingItem && (<EditMenuItemForm 
        item={editingItem}
        close={setEditingItem}
        updatedItem={updateMenuItem}
      />)}
      <div className="p-4 bg-white" ><QRCode value={`http://localhost:5173/menu/${decoded.id}`} /></div>
    </div>
  )
}

export default Dashboard
