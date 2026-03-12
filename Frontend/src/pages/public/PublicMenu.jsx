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
    <div className="min-h-screen bg-[#40513B] py-12 px-4 flex flex-col items-center relative font-sans tracking-wide">
      {lastOrder && (
        <div className="w-full bg-[#E5D9B6] border-[3px] border-[#2F3D2B] text-[#2F3D2B] py-3 text-center font-black text-sm shadow-[4px_4px_0px_#2F3D2B] rounded-xl mb-6 max-w-4xl flex items-center justify-center gap-2 uppercase tracking-wide">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
            <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
          </svg>
          Your last order number was: #{lastOrder}
        </div>
      )}

      {/* View Cart Sticky Button */}
      {cart.length > 0 && (
         <div className="fixed bottom-6 right-6 md:top-12 md:bottom-auto z-50">
           <Link to="/cart">
             <button className="bg-[#E67E22] text-[#2F3D2B] border-[3px] border-[#2F3D2B] font-black py-4 px-6 md:py-3 md:px-5 rounded-xl shadow-[4px_4px_0px_#2F3D2B] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#2F3D2B] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all flex items-center gap-3 uppercase tracking-wide">
               <div className="relative">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 md:h-6 md:w-6 stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                 </svg>
                 <span className="absolute -top-2 -right-2 bg-[#E5D9B6] text-[#2F3D2B] text-xs font-black w-5 h-5 flex items-center justify-center rounded border-[2px] border-[#2F3D2B] shadow-[2px_2px_0px_#2F3D2B]">
                   {cart.length}
                 </span>
               </div>
               <span className="hidden md:inline-block">View Cart</span>
             </button>
           </Link>
         </div>
      )}

      <div className="w-full max-w-4xl bg-[#E5D9B6] rounded-xl shadow-[8px_8px_0px_#2F3D2B] border-[3px] border-[#2F3D2B] p-8 md:p-12 relative overflow-hidden">
        {/* Subtle background decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#E5D9B6]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>

        <h1 className="text-4xl md:text-5xl font-black text-[#2F3D2B] text-center mb-12 tracking-tight relative z-10 border-b-[3px] border-[#2F3D2B] pb-6 uppercase drop-shadow-[2px_2px_0px_#628141]">
          Our Menu
        </h1>

        {loading && (
          <div className="flex flex-col justify-center items-center py-20 gap-6">
            <svg className="animate-spin h-12 w-12 text-[#E67E22] drop-shadow-[2px_2px_0px_#2F3D2B]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="text-[#2F3D2B] text-xl font-black animate-pulse uppercase tracking-widest">Preparing amazing dishes...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-500/10 border-[3px] border-red-500 rounded-xl p-4 mb-6 text-center shadow-[4px_4px_0px_#ef4444]">
            <p className="text-red-600 font-black uppercase tracking-wider">{error}</p>
          </div>
        )}

        {!loading && menu.length === 0 ? (
          <div className="text-center py-24 bg-gradient-to-br from-[#628141] to-[#40513B] rounded-xl border-[3px] border-[#2F3D2B] shadow-inner">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 text-[#E5D9B6]/50 mx-auto mb-6 drop-shadow-[2px_2px_0px_#2F3D2B]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            <p className="text-[#E5D9B6] text-3xl font-black mb-2 uppercase tracking-wide">Menu is empty</p>
            <p className="text-[#E5D9B6]/80 font-bold">Check back later for delicious additions.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
            {!loading && menu.map(item => (
              <div key={item._id} className="bg-gradient-to-br from-[#628141] to-[#40513B] rounded-xl p-6 shadow-[6px_6px_0px_#2F3D2B] border-[3px] border-[#2F3D2B] flex flex-col justify-between hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[8px_8px_0px_#2F3D2B] transition-all">
                
                <div>
                  <div className="flex justify-between items-start mb-6 gap-4">
                    <div className="pr-2">
                      <span className="bg-[#E5D9B6] text-[#2F3D2B] text-[10px] font-black px-2.5 py-1 rounded-md uppercase tracking-widest border-[2px] border-[#2F3D2B] shadow-[2px_2px_0px_#2F3D2B]">
                        {item.category}
                      </span>
                      <h3 className="text-2xl font-black text-[#E5D9B6] mt-4 capitalize tracking-wide drop-shadow-[1px_1px_0px_#2F3D2B]">{item.name}</h3>
                    </div>
                    <span className="text-2xl font-black text-[#E67E22] drop-shadow-[2px_2px_0px_#2F3D2B]">${item.price}</span>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t-[3px] border-[#2F3D2B]/20">
                  <div className="mb-6">
                    <span className={`text-xs font-black uppercase tracking-wider flex items-center gap-2 ${item.isAvailable ? 'text-[#E5D9B6]' : 'text-[#E67E22]'}`}>
                      <div className={`w-3 h-3 border-2 border-[#2F3D2B] rounded-full ${item.isAvailable ? 'bg-[#E5D9B6]' : 'bg-[#E67E22] animate-pulse'}`}></div>
                      {item.isAvailable ? "Available to order" : "Currently Unavailable"}
                    </span>
                  </div>

                  {/* Cart Controls */}
                  <div className="h-14 flex items-center">
                    {!item.isAvailable ? (
                        <button disabled className="w-full bg-[#E5D9B6]/20 text-[#2F3D2B] border-[3px] border-[#2F3D2B] font-black py-3 rounded-xl cursor-not-allowed shadow-[4px_4px_0px_#2F3D2B] opacity-70 uppercase tracking-widest">
                           Sold Out
                        </button>
                    ) : cart.some(c => c.menuId === item._id) ? (
                      <div className="w-full h-full flex items-center justify-between bg-[#E5D9B6] rounded-xl border-[3px] border-[#2F3D2B] overflow-hidden shadow-[4px_4px_0px_#2F3D2B]">
                        <button 
                          onClick={() => decrease(item._id)}
                          className="h-full px-5 bg-[#E5D9B6] border-r-[3px] border-[#2F3D2B] text-[#2F3D2B] hover:bg-[#E67E22] transition-colors focus:outline-none flex items-center justify-center active:bg-orange-600"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 stroke-[4]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4" />
                          </svg>
                        </button>
                        
                        <span className="text-[#2F3D2B] font-black text-xl select-none">
                          {cart.find(c => c.menuId === item._id)?.quantity || 0}
                        </span>
                        
                        <button 
                          onClick={() => AddToCart(item._id, item.name, item.price)}
                          className="h-full px-5 bg-[#E5D9B6] border-l-[3px] border-[#2F3D2B] text-[#2F3D2B] hover:bg-[#E67E22] transition-colors focus:outline-none flex items-center justify-center active:bg-orange-600"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 stroke-[4]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                          </svg>
                        </button>
                      </div>
                    ) : (
                      <button 
                        onClick={() => AddToCart(item._id, item.name, item.price)}
                        className="w-full h-full bg-[#E5D9B6] text-[#2F3D2B] font-black rounded-xl border-[3px] border-[#2F3D2B] shadow-[4px_4px_0px_#2F3D2B] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#2F3D2B] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all uppercase tracking-wide flex justify-center items-center gap-2"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                        </svg>
                        Add to Order
                      </button>
                    )}
                  </div>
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
