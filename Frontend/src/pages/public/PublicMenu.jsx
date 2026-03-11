import { useState, useEffect } from "react"
import { useParams } from "react-router-dom"
import { useCart } from "../../context/CartContext.jsx"
import { Link } from "react-router-dom"



const PublicMenu = () => {
  const [menu, setMenu] = useState([])
  const [loading, setLoading] = useState(true)
  const { cart, AddToCart, decrease } = useCart();
  const [error, setError] = useState("")
  const { restaurantId } = useParams()
  const [lastOrder, setLastOrder] = useState(null)

  useEffect(() => {
    const stored = localStorage.getItem("lastOrder")

    if (!stored) return

    const parsed = JSON.parse(stored)

    const TEN_MIN = 10 * 60 * 1000

    if (Date.now() - parsed.time > TEN_MIN) {
      localStorage.removeItem("lastOrder")
    } else {
      setLastOrder(parsed.orderNumber)
    }
  }, [])


  useEffect(() => {
    async function getMenu() {
      setLoading(true)
      let res
      try {
        res = await fetch(`http://localhost:5000/api/menu/${restaurantId}`, {
          method: 'GET',
        })
        const data = await res.json()
        if (!res.ok) {
          return setError(data.message || "something went wrong")
        }
        setMenu(data)
      } catch (error) {
        setError("something went wrong")
      } finally {
        setLoading(false)
      }
    }
    getMenu()

  }, [restaurantId])

  useEffect(() => {
    console.log(cart);

  }, [cart])



  return (
    <div className="min-h-screen bg-[#40513B] py-12 px-4 flex flex-col items-center">
      {lastOrder && (
        <div className="bg-black p-3 text-center">
          Your last order number: #{lastOrder}
        </div>
      )}
      <div className="w-full max-w-4xl bg-[#628141] rounded-2xl shadow-2xl border border-[#E5D9B6]/10 p-8">
        <h1 className="text-4xl font-extrabold text-[#E5D9B6] text-center mb-10 tracking-tight">Our Menu</h1>
        <Link to="/cart">
          <button>
            View Cart ({cart.length})
          </button>
        </Link>

        {loading && (
          <div className="flex justify-center items-center py-20">
            <p className="text-[#E5D9B6] text-lg font-medium animate-pulse">Loading amazing dishes...</p>
          </div>
        )}

        {error && (
          <div className="bg-[#E67E22]/10 border border-[#E67E22]/50 rounded-xl p-4 mb-6 text-center">
            <p className="text-[#E67E22] font-semibold">{error}</p>
          </div>
        )}

        {!loading && menu.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-[#E5D9B6]/70 text-xl font-medium">Menu is currently empty.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {!loading && menu.map(item => (
              <div key={item._id} className="bg-[#40513B] rounded-xl p-6 border border-[#E5D9B6]/10 flex flex-col justify-between hover:border-[#E67E22]/50 transition-colors">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <span className="bg-[#628141] text-[#E5D9B6] text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-widest border border-[#E5D9B6]/20">
                      {item.category}
                    </span>
                    <h3 className="text-xl font-bold text-[#E5D9B6] mt-2 capitalize">{item.name}</h3>
                  </div>
                  <span className="text-xl font-bold text-[#E67E22]">${item.price}</span>
                </div>
                <div className="mt-4 pt-4 border-t border-[#E5D9B6]/10 flex items-center">
                  <span className={`text-sm font-medium ${item.isAvailable ? 'text-[#E5D9B6]' : 'text-red-400 opacity-70'}`}>
                    {item.isAvailable ? "Available to order" : "Currently Unavailable"}
                  </span>
                </div>
                <div>
                  {cart.some(c => c.menuId === item._id) ?
                    <div>
                      <button onClick={() => AddToCart(item._id)}>+1</button>
                      <span className="text-[#E5D9B6] font-bold">
                        {cart.find(c => c.menuId === item._id)?.quantity || 0}
                      </span>
                      <button onClick={() => decrease(item._id)}>-1</button>
                    </div>
                    :
                    <button onClick={() => AddToCart(item._id, item.name, item.price)}>Add to cart</button>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default PublicMenu
