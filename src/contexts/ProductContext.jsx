/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react"



const ProductContext = createContext()

export default function ProductProvider({children}){


    const [products, setProducts] = useState(null)

    useEffect(()=>{
        console.log("le useEffect du provider est apellé")
        if(products === null){
          
        fetch('https://fakestoreapi.com/products')
        .then(response => response.json())
        .then(data =>{
            setProducts(data)
            console.log("Le contexte a recu les pproduits")
            console.log(data)
        })
        }
    }, [])

    return(
        <ProductContext.Provider value={{products}}>
            {children}
        </ProductContext.Provider>
    )

}

export function useProducts(){
    return useContext(ProductContext)
}