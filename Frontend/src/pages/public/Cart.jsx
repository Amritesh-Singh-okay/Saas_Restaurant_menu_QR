import { useCart } from "../../context/CartContext.jsx"
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API } from "../../config/api"

const Cart = () => {
    const { cart, AddToCart, decrease, clearCart } = useCart();
    const navigate = useNavigate();

    const [name, setName] = useState("")
    const [orderNumber, setOrderNumber] = useState(null)
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)

    const total = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity
    }, 0)

    const handleOrder = async () => {
        if (cart.length === 0) {
            return setError("Cart is empty")
        }
        if (loading) {
            return
        }
        setLoading(true)
        setError("")

        const customerName = name?.trim() || "Guest"

        try {
            const res = await fetch(`${API}/api/orders`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    customerName,
                    items: cart.map(item => ({
                        menuId: item.menuId,
                        quantity: item.quantity
                    }))
                }),
            })

            const data = await res.json()

            if (!res.ok) {
                return setError(data.message || "Order failed")
            }

            clearCart()
            setName("")
            setOrderNumber(data.orderNumber)
            localStorage.setItem(
                "lastOrder",
                JSON.stringify({
                    orderNumber: data.orderNumber,
                    time: Date.now()
                })
            )

        } catch (err) {
            setError("Server error")
        } finally {
            setLoading(false)
        }
    }

    // success screen
    if (orderNumber) {
        return (
            <div className="min-h-screen bg-[#40513B] flex items-center justify-center p-4">
                <div className="bg-[#E5D9B6] border-[3px] border-[#2F3D2B] shadow-[8px_8px_0px_#2F3D2B] rounded-xl p-10 max-w-md w-full text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-[#628141] to-[#40513B] border-[3px] border-[#2F3D2B] shadow-[4px_4px_0px_#2F3D2B] rounded-full flex items-center justify-center mx-auto mb-8">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-[#E5D9B6]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h2 className="text-4xl font-black text-[#2F3D2B] mb-2 uppercase tracking-tight">Order Placed!</h2>
                    <p className="text-[#2F3D2B]/80 font-bold mb-8">Your order has been sent to the kitchen.</p>

                    <div className="bg-gradient-to-br from-[#628141] to-[#40513B] py-6 px-4 rounded-xl border-[3px] border-[#2F3D2B] shadow-inner mb-8">
                        <p className="text-sm font-black text-[#E5D9B6] uppercase tracking-widest mb-2 border-b-[2px] border-[#2F3D2B] pb-2">Order Number</p>
                        <h1 className="text-5xl font-black text-[#E67E22] drop-shadow-[2px_2px_0px_#2F3D2B]">#{orderNumber}</h1>
                    </div>

                    <p className="text-[#2F3D2B] font-black uppercase tracking-wide">Please wait for your number to be called.</p>
                </div>
            </div>
        )
    }

    if (cart.length === 0) {
        return (
            <div className="min-h-screen bg-[#40513B] flex flex-col items-center justify-center p-4">
                <div className="bg-[#E5D9B6] rounded-xl p-6 sm:p-10 max-w-md w-full text-center border-[3px] border-[#2F3D2B] shadow-[8px_8px_0px_#2F3D2B] flex flex-col items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 sm:h-24 sm:w-24 text-[#2F3D2B]/50 mb-6 drop-shadow-[2px_2px_0px_#2F3D2B]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <h2 className="text-2xl sm:text-3xl font-black text-[#2F3D2B] mb-2 uppercase tracking-wide">Your cart is empty</h2>
                    <p className="text-[#2F3D2B]/80 font-bold mb-8">Looks like you haven't added anything yet.</p>
                    <button
                        onClick={() => navigate(-1)}
                        className="w-full bg-[#E67E22] text-[#2F3D2B] font-black py-3 px-8 rounded-xl border-[3px] border-[#2F3D2B] shadow-[4px_4px_0px_#2F3D2B] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#2F3D2B] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all uppercase tracking-wider"
                    >
                        Back to Menu
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-[#40513B] py-10 px-4 font-sans tracking-wide">
            <div className="max-w-3xl mx-auto">

                {/* Header */}
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-0 mb-8 pb-4 border-b-[3px] border-[#2F3D2B]">
                    <h1 className="text-3xl sm:text-4xl font-black text-[#E5D9B6] tracking-tight flex items-center gap-3 uppercase drop-shadow-[2px_2px_0px_#2F3D2B]">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 sm:h-8 sm:w-8 text-[#E67E22] drop-shadow-[2px_2px_0px_#2F3D2B]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        Your Order
                    </h1>
                    <button
                        onClick={() => navigate(-1)}
                        className="text-[#E5D9B6] hover:text-[#E67E22] font-black uppercase tracking-wider transition-colors flex items-center gap-1 drop-shadow-[1px_1px_0px_#2F3D2B]"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                        Back
                    </button>
                </div>

                {error && (
                    <div className="bg-red-500/10 border-[3px] border-red-500 text-red-600 p-4 rounded-xl mb-6 text-center text-sm font-black shadow-[4px_4px_0px_#ef4444]">
                        {error}
                    </div>
                )}

                <div className="bg-[#E5D9B6] rounded-xl shadow-[8px_8px_0px_#2F3D2B] border-[3px] border-[#2F3D2B] overflow-hidden mb-8">
                    <div className="p-6 sm:p-8">
                        <div className="space-y-6">
                            {cart.map(item => (
                                <div key={item.menuId} className="flex items-center justify-between pb-6 border-b-[3px] border-[#2F3D2B]/20 last:border-0 last:pb-0">
                                    <div className="flex-1">
                                        <h3 className="text-2xl font-black text-[#2F3D2B] mb-1 capitalize">{item.name}</h3>
                                        <p className="text-[#2F3D2B]/80 font-bold">₹{item.price.toFixed(2)} each</p>
                                    </div>

                                    <div className="flex flex-col items-end gap-3">
                                        <div className="text-xl font-black text-[#E67E22] drop-shadow-[1px_1px_0px_#2F3D2B]">
                                            ₹{(item.quantity * item.price).toFixed(2)}
                                        </div>
                                        <div className="flex items-center bg-gradient-to-br from-[#628141] to-[#40513B] rounded-lg border-[3px] border-[#2F3D2B] shadow-[2px_2px_0px_#2F3D2B] overflow-hidden">
                                            <button
                                                onClick={() => decrease(item.menuId)}
                                                className="w-10 h-10 flex items-center justify-center text-[#E5D9B6] hover:bg-[#E67E22] hover:text-[#2F3D2B] transition-colors border-r-[3px] border-[#2F3D2B]"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4" />
                                                </svg>
                                            </button>

                                            <span className="w-10 text-center text-[#E5D9B6] font-black text-lg select-none">
                                                {item.quantity}
                                            </span>

                                            <button
                                                onClick={() => AddToCart(item.menuId)}
                                                className="w-10 h-10 flex items-center justify-center text-[#E5D9B6] hover:bg-[#E67E22] hover:text-[#2F3D2B] transition-colors border-l-[3px] border-[#2F3D2B]"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-[#628141] to-[#40513B] p-6 sm:p-8 border-t-[3px] border-[#2F3D2B] shadow-inner">
                        <div className="flex justify-between items-center mb-8 border-b-[2px] border-[#2F3D2B] pb-4">
                            <span className="text-[#E5D9B6] text-xl font-black uppercase tracking-wider">Total Amount</span>
                            <span className="text-4xl font-black text-[#E5D9B6] leading-none drop-shadow-[2px_2px_0px_#2F3D2B]">₹{total.toFixed(2)}</span>
                        </div>

                        <div className="space-y-6">
                            <div className="flex flex-col gap-1.5">
                                <label className="text-sm font-black text-[#E5D9B6] uppercase tracking-wider">Order Name (Optional)</label>
                                <input
                                    type="text"
                                    placeholder="Enter your name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full bg-[#E5D9B6] border-[3px] border-[#2F3D2B] shadow-[4px_4px_0px_#2F3D2B] text-[#2F3D2B] placeholder-[#2F3D2B]/50 px-4 py-3 rounded-xl font-medium focus:outline-none focus:translate-x-[2px] focus:translate-y-[2px] focus:shadow-[2px_2px_0px_#2F3D2B] transition-all"
                                />
                            </div>

                            <button
                                onClick={handleOrder}
                                disabled={loading}
                                className="w-full bg-[#E67E22] text-[#2F3D2B] font-black text-xl py-4 px-6 rounded-xl border-[3px] border-[#2F3D2B] shadow-[4px_4px_0px_#2F3D2B] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#2F3D2B] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all flex justify-center items-center gap-2 uppercase tracking-widest mt-4 disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                {loading ? "Placing Order..." : (
                                    <>
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                        </svg>
                                        Place Order
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Cart