import { createContext, useContext, useState } from "react"

const CartContext = createContext()

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([])

  const AddToCart = (id,name,price)=>{
    setCart(prev=>{
      const existingItem = prev.find(item => item.menuId === id);

      if (existingItem) {
      return prev.map(item =>
        item.menuId === id ? { ...item, quantity: item.quantity + 1 } : item
      );
    }

    return [...prev, { menuId: id, name: name, price: price, quantity: 1 }]
    })
  }

  const decrease  = (itemid) => {
    setCart(prev =>
      prev.map((item) => {
        if (item.menuId === itemid) {
          return { ...item, quantity: item.quantity - 1 }

        }
        return item
      })
        .filter(item => item.quantity > 0)
    )
  }

  return (
    <CartContext.Provider value={{ cart,AddToCart,decrease }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  return useContext(CartContext)
}