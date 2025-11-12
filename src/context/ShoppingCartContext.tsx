import { createContext,ReactNode, useState,useContext ,useEffect,useMemo} from "react";
import ShoppingCart from "../components/ShoppingCart";
import storeItems from '../data/items.json' 
import { useLocalStorage } from "../hooks/useLocalStorage";



type ShoppingCartProviderProps ={
    children:ReactNode
}

interface CartItem{
    id:number 
    quantity: number
}

type ShoppingCartContext ={
    toggleCart:()=>void
    getItemQuantity:(id:number)=>number 
    quantityIncreaseKarDo:(id:number)=>void
    quantityDecreaseKarDo:(id:number)=>void
    removeKoroCartSe:(id:number)=>void
    cartItems: CartItem[]
    cartQuantity: number
    getItemTotalAmount:number
    
}

 const ShoppingCartContext =createContext({} as ShoppingCartContext);
 

 export function useShoppingCart() {
    return useContext(ShoppingCartContext);
  }

export function ShoppingCartProvider({children}:ShoppingCartProviderProps){


  /*const productsJson= JSON.stringify(storeItems);
  const products = JSON.parse(productsJson) as {
    id: number;
    name: string;
    price: number;
    imgUrl: string;
  }[];*/
  const products = storeItems as {
    id: number;
    name: string;
    price: number;
    imgUrl: string;
  }[];

  console.log("products",products);
  

  

    const [cartItems, setCartItems] = useState<CartItem[]>(
      []
    )
    const {setItem,getItem}=useLocalStorage("cart");
    useEffect(() => {
      const stored = getItem();
      if (stored) {
        setCartItems(stored);
      }
    }, []);
    
    useEffect(() => {
      setItem(cartItems);
    }, [cartItems]);

    const [isOpen,setOpen]=useState<boolean>(false)
    //setOpen(true)
    
      /*useEffect(() => {
        console.log("🛒 cartItems updated:", cartItems);
      }, [cartItems]);*/

    const cartQuantity = cartItems.reduce(
        (quantity, item) => item.quantity + quantity,
        0
      )
//
      // Maybe you meant to find items from products?
     /*const itemAll = cartItems.map(item => products.find(product => product.id === item.id));
      let totalpricelist;
      for(let i=0,i<itemAll.length,i++){
        if(itemAll[i]===cartItems[i]){
          const totalcost = cartItems[i].quantity*itemAll[i]?.price
        }
        totalpricelist.push(totalcost);

      }
      console.log("ITEMS ARE HERE",itemAll);
      */
      /*const itemAll = cartItems.map(item => products.find(product => product.id === item.id));
      const totalpricelist: number[] = [];
      
      for (let i = 0; i < itemAll.length; i++) {
        const product11 = itemAll[i];
        const cartItem11 = cartItems[i];
      
        if (product11) { // product may be undefined if not found
          const totalCost = cartItem11.quantity * product11.price;
          totalpricelist.push(totalCost);
        }
      }
      
      console.log("ITEMS ARE HERE:", itemAll);
      console.log("Total price list:", totalpricelist);
      const getItemTotalAmount =totalpricelist.reduce((a ,b)=>a+b,0);
      console.log("GetIteMTotalAmout",getItemTotalAmount);

      */
      const getItemTotalAmount = useMemo(() => {
        const itemAll = cartItems.map(item => 
          products.find(product => product.id === item.id)
        );
      
        const totalpricelist: number[] = [];
      
        for (let i = 0; i < itemAll.length; i++) {
          const productIndex = itemAll[i];
          const cartItemIndex = cartItems[i];
      
          if (productIndex) {
            const totalCost = cartItemIndex.quantity * productIndex.price;
            totalpricelist.push(totalCost);
          }
        }
      
        console.log("ITEMS ARE HERE:", itemAll);
        console.log("Total price list:", totalpricelist);
      
        const totalAmount = totalpricelist.reduce((a, b) => a + b, 0);
      
        console.log("GetItemTotalAmount", totalAmount);
      
        return totalAmount;
      }, [cartItems, products]);
      

      

      //const getItemTotalAmount =  cartItems.find(item => item.id === id);
      //const product = products.find(product => product.id === id);
      
        //if (!item || !product) {
        //  return 0;
        //}
      
        //return item.quantity * product.price;
      //*/

      useEffect(()=>{
        console.log("Cart Quantity total:",cartQuantity);
      },[cartQuantity])


      useEffect(() => {
        console.log("🛒 cartItems updated:", cartItems);
      }, [cartItems]);

      useEffect(() => { 
        const totalIds = cartItems
          .map(item => item.id)                  
          .reduce((a, b) => a + b, 0);     
        console.log("Sum of all item IDs:", totalIds);
      }, [cartItems]);

    
    /*const openCart=()=>{
        setOpen(true)
    }
    const closeCart=()=>{
        setOpen(false)
    }*/
   const toggleCart=()=>{
    setOpen(prev=>!prev);
   }

    function getItemQuantity(id:number):number{
        const item = cartItems.find(item => item.id === id);
        return item ? item.quantity : 0;
        
    }

    
    
    function quantityIncreaseKarDo(id:number){
       // console.log("quantityIncreaseKarDo:", id);
        setCartItems(currItems => {
            if (currItems.find(item => item.id === id) == null) {
              return [...currItems, {id,quantity: 1} ]
            } else {
              return currItems.map(item => {
                if (item.id === id) {
                  return { ...item, quantity: item.quantity + 1 }
                } else {
                  return item
                }
              })
            }
          })
    }
                          

    function quantityDecreaseKarDo(id:number){
       // console.log("quantityDecreaseKarDo :", id);
        setCartItems(currItems => {
            if (currItems.find(item => item.id === id)?.quantity === 1) {
              return currItems.filter(item => item.id !== id)
            } else {
              return currItems.map(item => {
                if (item.id === id) {
                  return { ...item, quantity: item.quantity - 1 }
                } else {
                  return item
                }
              })
            }
          })
    }


    function removeKoroCartSe(id:number){
        //console.log(" removeKoroCartSe :", id);
        setCartItems(currItems => {
            return currItems.filter(item => item.id !== id)
          })

    }
    return (
        <ShoppingCartContext.Provider value={
            {
            getItemQuantity,
            quantityIncreaseKarDo,
            quantityDecreaseKarDo,
            removeKoroCartSe,
            cartItems,
            cartQuantity,
            toggleCart,
            getItemTotalAmount
            //openCart,
            //closeCart
            }
        }>
            {children}
         <ShoppingCart isOpen={isOpen}/>
        </ShoppingCartContext.Provider>
    )
}