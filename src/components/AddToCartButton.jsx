import { useCart } from "../contexts/CartContext"
export default function AddToCartButton({product}) {

    const {isInCart, addToCart, removeFromCart} = useCart()
    return (
        isInCart(product) ? <button className="enlever" onClick={()=>{removeFromCart(product)}}>
            Enlever du panier
        </button> : <button onClick={()=>{addToCart(product)}}>
            Ajouter au panier
        </button>
    )
}
