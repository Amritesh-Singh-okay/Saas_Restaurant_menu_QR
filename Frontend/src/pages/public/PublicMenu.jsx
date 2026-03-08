import { useState,useEffect } from "react"
import { useParams } from "react-router-dom"




const PublicMenu = () => {
    const [menu, setMenu] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const {restaurantId} = useParams()

    useEffect(() => {
      async function getMenu() {
        setLoading(true)
        let res
        try {
            res = await fetch(`http://localhost:5000/api/menu/${restaurantId}`, {
              method: 'GET',
            })
            const data = await res.json()
            if(!res.ok){
                return setError(data.message || "something went wrong")
            }
            setMenu(data)
        } catch (error) {
            setError("something went wrong")
        }finally{
            setLoading(false)
        }
      }
      getMenu()
      
    }, [restaurantId])
    

  return (
    <div>
        {loading && <p>Loading menu...</p>}

        {error && <p className="text-red-500 text-sm font-medium">{error}</p>}
        {!loading && menu.length ===0?"Menu is empty":menu.map(item=>(
        <div key={item._id} >
            <div>{item.name}</div>
            <div>{item.price}</div>
            <div>{item.category}</div>
            <div>{item.isAvailable?"Available":"not Available"}</div>
        </div>
      ))}
      
    </div>
  )
}

export default PublicMenu
