/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from "react";

const CartContext = createContext()

export default function CartProvider({children}){

    const [cart, setCart] = useState([])

    function addToCart(product){
        if(!cart.includes(product)){
            console.log("le produit a ét éajouté", product)
            setCart([...cart, product])
        } 
    }

    function removeFromCart(product){
        setCart(cart.filter(prod => prod.id != product.id ))
    }

    function isInCart(product){
       return cart.includes(product)
    }

    return(
        <CartContext.Provider value={{cart, addToCart, removeFromCart, isInCart}}>
            {children}
        </CartContext.Provider>
    )
}

export function useCart(){
    return useContext(CartContext)
}