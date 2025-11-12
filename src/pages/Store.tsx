import StoreItems from '../data/items.json' 
import StoreItem from '../components/StoreItem'

const Store = () => {
  return (
    <>
      <h2>Store</h2>
      <div className='grid  gap-8 lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-1'>
        {StoreItems.map(item => (
          <StoreItem key={item.id}{...item}/*key={item.id} id={item.id} imgUrl={item.imgUrl} price={item.price} name={item.name}*/ 
          />
        ))}
      </div>
    </>
  )
}

export default Store
