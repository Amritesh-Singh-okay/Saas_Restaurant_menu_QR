import { useCart } from "../../context/CartContext.jsx"

const Cart = () => {
    const { cart, AddToCart, decrease } = useCart();
    const total = cart.reduce((sum,item)=>{
        return sum += item.price*item.quantity 
    },0)
    return (
        <div>
            {cart.map((item => {
                return <div key={item.name} >
                    <div>{item.name}</div>
                    <div>{item.quantity}</div>
                    <div>
                        <button onClick={() => AddToCart(item.menuId)}>+1</button>
                        <span className="text-[#E5D9B6] font-bold">
                            {item.quantity}
                        </span>
                        <button onClick={() => decrease(item.menuId)}>-1</button>
                    </div>
                    <div>{item.price}</div>
                    <div>
                        total price = {item.quantity * item.price}
                    </div>
                </div>
            }))}
            <div>
                total price = ${total}
            </div>
        </div>
    )
}

export default Cart
