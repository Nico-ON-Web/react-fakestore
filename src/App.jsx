

import { useProducts } from "./contexts/ProductContext"
import { useCart } from "./contexts/CartContext"
import AddToCartButton from "./components/AddToCartButton"


function App() {
  const {products} = useProducts()
  const {cart}= useCart()
  
  return (
    <div className="flex">
      <div className="catalogue">
        <h1>Liste des produits</h1>
        <div className="flex gap32">

      
      {
        products&&products.map(elt=>{
          return <div className="card-product" key={elt.id}>
          
            <img src={elt.image} alt="" />
            <div className="content">
              <h5>{elt.title}</h5>
            <p className="description">{elt.description}</p>
            <p className="price">{elt.price}$</p>
              </div>  
            
            <AddToCartButton product={elt}/>
          </div>
        })
      }  </div>
      </div>
      <div className="panier">
        <div className="sticky">
        <h2>Mon panier</h2>
      {cart&&cart.map(elt=>{
        return <div key={elt.id} className="flex gap16 cart-item">
           <img src={elt.image} alt="" />
           <div>
              <h5>{elt.title}</h5>
              <p className="price">{elt.price}$</p>
           </div>
          
        </div>
      })}
    </div>
    </div>
    </div>
  )
}

export default App
