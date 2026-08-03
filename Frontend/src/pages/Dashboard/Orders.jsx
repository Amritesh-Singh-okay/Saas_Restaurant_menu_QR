import { useEffect, useState } from "react"
import { io } from "socket.io-client"
import { useNavigate } from "react-router-dom"
import { API } from "../../config/api"
import { apiFetch } from "../../services/api"
import { useAuth } from "../../context/AuthContext"
import { useToast } from "../../context/ToastContext"
import { OrderCardSkeleton } from "../../components/Skeleton"

const Orders = () => {
    const navigate = useNavigate()
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("");
    const { user, logout } = useAuth()
    const toast = useToast()
    const restaurantId = user?.id || null

    async function getOrders() {
        if (!restaurantId) return;
        setError("")
        try {
            const data = await apiFetch(`/api/orders/${restaurantId}`);
            setOrders(data);
        } catch (err) {
            setError(err.message || "Something went wrong :");
        } finally {
            setLoading(false);
        }
    }
    
    useEffect(() => {
        if (!restaurantId) return;
        const socket = io(API, {
            transports: ["websocket"],
            withCredentials: true
        })

        socket.emit("join_restaurant", restaurantId)

        socket.on("new_order", () => {
            console.log("New order received")
            getOrders()
        })

        return () => {
            socket.disconnect()
        }
    }, [restaurantId])
    
    useEffect(() => {
        getOrders()
    }, [restaurantId])

    const handleclick = async (orderID, status) => {
        setError("")
        try {
            await apiFetch(`/api/orders/${orderID}`, {
                method: 'PATCH',
                body: JSON.stringify({ "status": status }),
            });
            toast.info(`Order status updated to "${status}"`);
            if (status === "completed") {
                await getOrders()
                setTimeout(() => {
                    setOrders(prev => prev.filter(o => o._id !== orderID))
                }, 5000)
            } else {
                await getOrders()
            }
        } catch (err) {
            setError(err.message || "Something went wrong :");
            toast.error(err.message || "Failed to update status");
        }
    }

    const getStatusColor = (status) => {
        switch (status) {
            case 'pending': return 'bg-[#E67E22] text-[#2F3D2B]'
            case 'preparing': return 'bg-[#E5D9B6] text-[#2F3D2B]'
            case 'completed': return 'bg-[#40513B] text-[#E5D9B6] border-none shadow-none text-[#E5D9B6]/80'
            default: return 'bg-gray-400 text-[#2F3D2B]'
        }
    }

    return (
        <div className="min-h-screen bg-[#40513B] py-10 px-4 flex flex-col items-center font-sans tracking-wide">
            <div className="w-full max-w-7xl">
                
                {/* Header */}
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-0 mb-10 pb-6 border-b-[3px] border-[#2F3D2B]">
                    <h1 className="text-3xl sm:text-4xl font-black text-[#E5D9B6] tracking-tight flex items-center gap-3 uppercase drop-shadow-[2px_2px_0px_#2F3D2B]">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 sm:h-10 sm:w-10 text-[#E67E22] drop-shadow-[2px_2px_0px_#2F3D2B]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                        Orders
                    </h1>
                    <div className="flex items-center gap-3 w-full sm:w-auto">
                        <button 
                            onClick={() => navigate('/dashboard')}
                            className="flex-1 sm:flex-none bg-[#E5D9B6] border-[3px] border-[#2F3D2B] shadow-[4px_4px_0px_#2F3D2B] hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[6px_6px_0px_#2F3D2B] text-[#2F3D2B] font-black py-2.5 px-6 rounded-xl active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all flex items-center justify-center gap-2 uppercase tracking-wide text-sm sm:text-base"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            Dashboard
                        </button>
                        <button 
                            onClick={logout}
                            className="flex-1 sm:flex-none bg-[#e74c3c] border-[3px] border-[#2F3D2B] shadow-[4px_4px_0px_#2F3D2B] text-white font-black py-2.5 px-6 rounded-xl hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#2F3D2B] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all flex items-center justify-center gap-2 uppercase tracking-wide text-sm sm:text-base"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                            </svg>
                            Logout
                        </button>
                    </div>
                </div>

                {error && <p className="bg-red-500/10 border-2 border-red-500 text-red-600 p-3 rounded-xl text-center font-bold shadow-[4px_4px_0px_#ef4444] mb-8">{error}</p>}

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <OrderCardSkeleton />
                        <OrderCardSkeleton />
                        <OrderCardSkeleton />
                    </div>
                ) : orders.length === 0 && !error ? (
                    <div className="flex flex-col items-center justify-center py-20 sm:py-32 bg-[#E5D9B6] border-[3px] border-[#2F3D2B] rounded-2xl shadow-[8px_8px_0px_#2F3D2B] px-4 text-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 sm:h-20 sm:w-20 text-[#2F3D2B]/50 mb-6 drop-shadow-[2px_2px_0px_#2F3D2B]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                        </svg>
                        <p className="text-2xl sm:text-3xl text-[#2F3D2B] font-black uppercase tracking-wider">No active orders</p>
                        <p className="text-[#2F3D2B]/80 font-bold mt-2">New orders will appear here automatically.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {orders.map(order => (
                            <div key={order._id} className="bg-gradient-to-br from-[#628141] to-[#40513B] border-[3px] border-[#2F3D2B] rounded-xl p-6 shadow-[6px_6px_0px_#2F3D2B] flex flex-col justify-between hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[8px_8px_0px_#2F3D2B] transition-all">
                                
                                <div className="mb-6">
                                    <div className="flex flex-col sm:flex-row justify-between items-start mb-4 gap-4">
                                        <div>
                                            <span className={`text-[10px] font-black px-2.5 py-1 rounded border-[2px] border-[#2F3D2B] shadow-[2px_2px_0px_#2F3D2B] uppercase tracking-widest ${getStatusColor(order.status)}`}>  
                                                {order.status}
                                            </span>
                                            <h3 className="text-2xl font-black text-[#E5D9B6] mt-4 capitalize drop-shadow-[1px_1px_0px_#2F3D2B]">
                                                {order.customerName || "Guest"}
                                            </h3>
                                        </div>
                                        <div className="text-xl font-black text-[#E67E22] bg-[#2F3D2B] px-3 py-1 rounded-xl border-[3px] border-[#2F3D2B] shadow-[2px_2px_0px_#40513B]">
                                            #{order.orderNumber}
                                        </div>
                                    </div>
                                    <div className="text-xs font-bold text-[#E5D9B6]/60 mb-4 uppercase tracking-wider">
                                        Ordered: {new Date(order.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                    </div>

                                    <div className="bg-[#40513B] rounded-lg p-5 border-[3px] border-[#2F3D2B] shadow-inner">
                                        <h4 className="text-sm font-black text-[#E5D9B6]/80 mb-3 uppercase tracking-wider border-b-[2px] border-[#2F3D2B] pb-2">Items</h4>
                                        <ul className="space-y-3">
                                            {order.items.map(item => (
                                                <li key={item._id} className="flex justify-between items-center text-[#E5D9B6]">
                                                    <div className="flex items-center gap-3">
                                                        <span className="font-black text-[#E67E22] text-sm bg-[#E67E22]/20 border border-[#E67E22]/50 px-2 py-0.5 rounded">{item.quantity}x</span>
                                                        <span className="font-bold">{item.name}</span>
                                                    </div>
                                                    <span className="font-black">₹{(item.price * item.quantity).toFixed(2)}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                <div className="mt-auto pt-5 border-t-[3px] border-[#2F3D2B]/20">
                                    <div className="flex justify-between items-center mb-6">
                                        <span className="text-[#E5D9B6]/80 font-black uppercase tracking-wider">Total Price:</span>
                                        <span className="text-2xl font-black text-[#E5D9B6] drop-shadow-[1px_1px_0px_#2F3D2B]">₹{order.totalPrice.toFixed(2)}</span>
                                    </div>
                                    
                                    <div className="flex flex-col gap-3">
                                        {order.status === "pending" && (
                                            <button 
                                                onClick={() => handleclick(order._id, "preparing")}
                                                className="w-full bg-[#E67E22] border-[3px] border-[#2F3D2B] shadow-[4px_4px_0px_#2F3D2B] text-[#2F3D2B] font-black text-lg py-3 px-4 rounded-xl hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#2F3D2B] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all uppercase tracking-wide"
                                            >
                                                Start Preparing
                                            </button>
                                        )}
                                        {order.status === "preparing" && (
                                            <button 
                                                onClick={() => handleclick(order._id, "completed")}
                                                className="w-full bg-[#E5D9B6] border-[3px] border-[#2F3D2B] shadow-[4px_4px_0px_#2F3D2B] text-[#2F3D2B] font-black text-lg py-3 px-4 rounded-xl hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#2F3D2B] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all uppercase tracking-wide flex justify-center items-center gap-2"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 stroke-[3]" viewBox="0 0 20 20" fill="currentColor">
                                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                </svg>
                                                Mark Completed
                                            </button>
                                        )}
                                        {order.status === "completed" && (
                                            <div className="w-full bg-[#40513B] text-[#E5D9B6]/50 font-black py-3 px-4 rounded-xl text-center border-[3px] border-[#2F3D2B] shadow-inner flex justify-center items-center gap-2 uppercase tracking-wider">
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                </svg>
                                                Completed
                                            </div>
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

export default Orders
