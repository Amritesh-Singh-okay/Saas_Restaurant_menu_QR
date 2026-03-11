import { useCart } from "../../context/CartContext.jsx"
import { useState } from "react";

const Cart = () => {
    const { cart, AddToCart, decrease, clearCart } = useCart();

    const [name, setName] = useState("")
    const [orderNumber, setOrderNumber] = useState(null)
    const [error, setError] = useState("")

    const total = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity
    }, 0)

    const handleOrder = async () => {
        if (cart.length === 0) {
            return setError("Cart is empty")
        }

        const customerName = name?.trim() || "Guest"

        try {
            const res = await fetch("http://localhost:5000/api/orders", {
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
        }
    }

    // success screen
    if (orderNumber) {
        return (
            <div className="text-center p-10">
                <h2 className="text-2xl font-bold">Order Placed!</h2>
                <p className="mt-4">Your order number is:</p>
                <h1 className="text-4xl font-bold mt-2">#{orderNumber}</h1>
                <p className="mt-4">Please wait for your number to be called.</p>
            </div>
        )
    }
    if (cart.length === 0) {
        return (
            <div className="text-center p-10">
                <h2 className="text-xl font-semibold">Your cart is empty</h2>
            </div>
        )
    }

    return (
        <div>

            {error && (
                <p className="text-red-500">{error}</p>
            )}

            {cart.map(item => (
                <div key={item.menuId}>
                    <div>{item.name}</div>

                    <div>
                        <button onClick={() => AddToCart(item.menuId)}>+1</button>

                        <span className="text-[#E5D9B6] font-bold">
                            {item.quantity}
                        </span>

                        <button onClick={() => decrease(item.menuId)}>-1</button>
                    </div>

                    <div>${item.price}</div>

                    <div>
                        total price = ${item.quantity * item.price}
                    </div>
                </div>
            ))}

            <div className="mt-4">
                <strong>Total: ${total}</strong>
            </div>

            <div className="mt-4">
                <input
                    type="text"
                    placeholder="Name (optional)"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
            </div>

            <div className="mt-4">
                <button onClick={handleOrder}>
                    Place Order
                </button>
            </div>

        </div>
    )
}

export default Cart