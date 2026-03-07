import { useEffect, useState } from "react"
import { useNavigate } from 'react-router-dom';
import MenuList from "./MenuList";

const Dashboard = () => {
  const navigate = useNavigate()
  const [menu, setMenu] = useState([])

  useEffect(() => {

    const fetchdata = async () => {
      try {
        const token = localStorage.getItem("token")
        const res = await fetch(`http://localhost:5000/api/menu`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization:`Bearer ${token}`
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
      {<MenuList menu={menu} />}
    </div>
  )
}

export default Dashboard
