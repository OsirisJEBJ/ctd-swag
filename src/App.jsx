import {useState} from 'react';
import {useEffect} from 'react';
import './App.css';
import inventoryData from './assets/inventory.json';
import Header from './Header';
import ProductList from './ProductList';
import ProductCard from './ProductCard';

function App() {
  const [inventory, setInventory] = useState([]);  
  useEffect (() => {
    setInventory([...inventoryData.inventory]);
  }, []);
  const[cart, setCart] = useState([]);

  function handleAddItemToCart(id) {
    const target = inventory.find((item) => item.id === id);
    if (!target){
      console.error('Cart error: item not found');
    return;
  }

     const cartItem = {...target, cartItem:Date.now()

     };

     console.log(cartItem);
     setCart([...cart, cartItem]);
  } 



  function promoteItem() {
    return (
      <ProductCard
        baseName="Limited Edition Tee!"
        baseDescription="Special limited edition neon green shirt with a metallic Code the Dream Logo shinier than the latest front-end framework! Signed by the legendary Frank!"
      />
    );
  }

 function addItemToCart(item) {
  setCart([...cart, item]);
 } 
 function removeItemFromCart(id) {
  const updatedCart = cart.filter((item) => item.id !== id);
  setCart([...updatedCart]);
 }

  return (
    <main>
   <Header />
   <ProductList inventory={inventory}
    handleAddItemToCart={handleAddItemToCart}
   >
     
    {promoteItem()}</ProductList> 

   </main>
  );
}

export default App
