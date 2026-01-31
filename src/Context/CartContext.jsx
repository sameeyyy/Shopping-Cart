import { createContext,useContext,useState } from "react";
const CartContext = createContext()

export const CartProvider = ({children}) =>{
    const [cart,setcart] = useState([])
    const addToCart = (Product) =>{
        setcart((prev)=>{
            const exsisting = prev.find((item)=> item.id === Product.id)
            if(exsisting){
         return prev.map((item)=> item.id === Product.id ? {...item, qty:item.qty + 1} : item)
            }
            return [...prev, {...Product,qty:1}]
        })
    }
    const removeFromCart = (id) =>{
         setcart((prev)=>prev.filter((item)=> item.id !== id))
    }
    const updateQty = (id,qty) =>{
        setcart((prev)=>prev.map((item)=>(item.id === id ? {...item,qty} : item)))
    }
    const total = cart.reduce((sum,item)=> sum + (item.price * item.qty), 0)
    return(
        <CartContext.Provider value={{cart,setcart,addToCart,removeFromCart,updateQty,total}}>
           {children}
        </CartContext.Provider>

    )

}
export const useCart = () => useContext(CartContext) 