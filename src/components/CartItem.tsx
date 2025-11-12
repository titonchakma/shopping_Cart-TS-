import { useShoppingCart } from "../context/ShoppingCartContext"
import storeItems from '../data/items.json' 
import FormatCurrency from "../utilities/FormatCurrency"




type CartItemProps={
    id:number 
    quantity:number 
}

const CartItem = ({id, quantity}:CartItemProps) => {
    const {quantityIncreaseKarDo, removeKoroCartSe, quantityDecreaseKarDo}=useShoppingCart();
    const item = storeItems.find(i => i.id === id)
if (item == null) return null
return (
    <>
    <div className="flex flex-row justify-between items-center gap-2">
        <div className="flex flex-row justify-items-start items-center gap-3">
            <div><img src={item.imgUrl} alt="" className="h-[100px] w-[150px]"/></div>
            <div className="flex flex-row justify-between items-center gap-3">
                <div className="flex flex-col justify-between items-center">
                 <span>{item.name}</span>
                 <span>{FormatCurrency(item.price)}</span>
                </div>
                <div>x <span className="mx-2">{quantity}</span></div> 

            </div>
        </div>
        <div className="flex justify-between items-center gap-6">
            <span onClick={()=>quantityIncreaseKarDo(id)} className="py-1 px-3 text-xl bg-lime-500 rounded-lg shadow-xl">+</span>
            <span onClick={()=>quantityDecreaseKarDo(id)} className="py-1 px-3 text-xl bg-rose-500 rounded-lg shadow-xl">-</span>
        </div>
        <div>
            <span>{FormatCurrency(item.price*quantity)}</span>
            <button onClick={()=>removeKoroCartSe(id)} className="ml-3 bg-indigo-500 text-white text-base px-3 py-1 rounded-lg shadow-xl">remove</button>
        </div>

    </div>
    <div></div>
    </>
)
}

    export default CartItem