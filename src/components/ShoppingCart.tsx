import { useShoppingCart } from "../context/ShoppingCartContext";
import FormatCurrency from "../utilities/FormatCurrency";
//import StoreItems from '../data/items.json'
import CartItem from "./CartItem";


type ShoppingCartProps = {
  isOpen: boolean
}


const ShoppingCart = ({ isOpen }: ShoppingCartProps) => {

  const{toggleCart,cartItems,getItemTotalAmount}=useShoppingCart()
 // if (!isOpen) return null;


  return (
      <>
      {isOpen?(
      <div className="fixed inset-0 z-50 flex">
        <div
          className="fixed inset-0  duration-300"
          onClick={toggleCart}
        >

        </div>
      
        <div className="ml-auto h-full w-full max-w-[648px] bg-slate-200 p-6 shadow-lg transform  duration-300 translate-x-0">
          
          <div className="flex flex-row justify-between items-center ">
            <h2 className="text-2xl font-bold ">Cart</h2>

            <button
              onClick={toggleCart}
              className="text-2xl text-white-500 hover:text-white-700 rounded-md px-5 py-3">
              close
            </button>  
          </div>
          
          {/* More content here... */}
          <div className="flex flex-col gap-3">{cartItems.map(item => (<CartItem key={item.id} {...item} />
            /*</*cartItem key={item.id} {...item}*//* CartItem />*/
          ))}</div>

          <span>Total: {" "} {FormatCurrency(getItemTotalAmount)}</span>
        </div>

      </div>)
      :null}
      
      </>
  )
}

export default ShoppingCart