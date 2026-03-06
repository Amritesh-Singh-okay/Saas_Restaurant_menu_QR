import { useEffect, useState } from "react"
import { useNavigate } from 'react-router-dom';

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
      {menu.map(item => {
        return <div key={item._id} >
          <div>{item.name}</div>
          <div>{item.price}</div>
          <div>{item.category}</div>
          <div>Available: {item.isAvailable ? "Yes" : "No"}</div>
        </div>

      })}
    </div>
  )
}

export default Dashboard
