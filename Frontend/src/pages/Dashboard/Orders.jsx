import { useEffect, useState } from "react"
import { io } from "socket.io-client"
import { jwtDecode } from "jwt-decode"
const Orders = () => {

    const [orders, setOrders] = useState([])
    const [error, setError] = useState("");

    const token = localStorage.getItem("token")
    let decoded = { id: "" }
    let restaurantId = null
    if (token) {
        try {
            decoded = jwtDecode(token)
            restaurantId = decoded.id
        } catch (e) { }
    }
    async function getOrders() {
        let res
        setError("")
        try {
            res = await fetch(`http://localhost:5000/api/orders/${restaurantId}`, {
                method: 'GET',
            })
        } catch (error) {
            setError("Something went wrong :")
            return
        }
        const data = await res.json()
        if (!res.ok) {
            return setError(data.message || "Something went wrong")
        }

        setOrders(data)
    }
    useEffect(() => {
        const socket = io("http://localhost:5000")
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
    }, [])

    const handleclick = async (orderID, status) => {
        let res
        setError("")
        try {
            res = await fetch(`http://localhost:5000/api/orders/${orderID}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ "status": status }),
            })
        } catch (error) {
            setError("Something went wrong :")
            return
        }
        const data = await res.json()
        if (!res.ok) {
            return setError(data.message || "Something went wrong")
        }
        if (status === "completed") {

            await getOrders()

            setTimeout(() => {
                setOrders(prev => prev.filter(o => o._id !== orderID))
            }, 5000)

        } else {
            await getOrders()
        }
    }


    return (
        <div>
            <div>{error && <p className="text-red-300 text-sm text-center font-medium">{error}</p>}</div>
            {orders.map(order => (
                <div key={order._id}>
                    <div>{order.customerName}</div>
                    <div>{order.orderNumber}</div>
                    <div>{order.items.map(item => (
                        <div key={item._id}>
                            <div>{item.name}</div>
                            <div>{item.price}</div>
                            <div>{item.quantity}</div>
                        </div>
                    ))}
                        <div>{order.totalPrice}</div>
                        <div>
                            {order.status === "pending" && (<button onClick={() => handleclick(order._id, "preparing")}>
                                Start Preparing
                            </button>)}
                        </div>
                        <div>
                            {order.status === "preparing" && (<button onClick={() => handleclick(order._id, "completed")}>
                                Mark Completed
                            </button>)}
                        </div>
                        <div>
                            {order.status === "completed" && (<div>Completed</div>)}
                        </div>
                        <div>{order.createdAt}</div>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default Orders
