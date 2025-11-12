
import FormatCurrency from '../utilities/FormatCurrency'
import { useShoppingCart } from '../context/ShoppingCartContext';


type StoreItemProps ={
    id: number
    name: string
    price: number
    imgUrl: string

}

const StoreItem = ({id,name,price,imgUrl}:StoreItemProps) => {

  const {
    getItemQuantity,
    quantityIncreaseKarDo,
    quantityDecreaseKarDo,
    removeKoroCartSe
    }=useShoppingCart();

  const quantity=getItemQuantity(id);
  return (
    <>
    <div>
      <div >
          <img src={imgUrl} alt=""  className='h-[400px]  w-full object-cover'/>
      </div>

      <div className='flex flex-col'>
          <div className='flex justify-between items-baseline'>
            <span>{name}</span>
            <span>{FormatCurrency(price)}</span>
          </div>  
      </div>

      <div className='mt-auto'>

        {quantity===0?(<button onClick={()=>{quantityIncreaseKarDo(id)}} className='w-full bg-lime-700 py-5 px-2 rounded-lg text-slate-200 text-lg font-medium shadow-lg hover:bg-green-600' >+Add to cart</button>):
          <div className='flex flex-col justify-between items-center gap-5'>
            <div className='flex justify-center items-center gap-5'>
              <button onClick={()=>quantityIncreaseKarDo(id)} className='bg-indigo-600 px-3 py-2 text-lg font-medium text-slate-100 rounded-md shadow-md hover:bg-indigo-400'>+</button>
              <div>
                <span>{quantity}</span>  in cart
              </div>
              <button onClick={()=>quantityDecreaseKarDo(id)} className='bg-indigo-600 px-3 py-2 text-lg font-medium text-slate-100 rounded-md shadow-md hover:bg-indigo-400'>-</button>

            </div>
            <div><button onClick={()=>removeKoroCartSe(id)} className='bg-red-700 px-5 py-2 text-lg font-medium text-slate-100 rounded-md shadow-md hover:bg-rose-600'>remove</button>
            </div>
          </div>
          }


      </div>

    </div>
    
    </>
  )
}

export default StoreItem