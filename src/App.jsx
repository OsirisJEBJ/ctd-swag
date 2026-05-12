import {useState} from 'react';
import {useEffect} from 'react';
import './App.css';
import inventoryData from './assets/inventory.json';
import Header from './Header';
import ProductList from './ProductList';
import ProductCard from './ProductCard';
import Cart from './Cart';

function App() {
  const [inventory, setInventory] = useState([]);
const year = new Date().getFullYear();

useEffect (() => {
    setInventory([...inventoryData.inventory]);
  }, []);
  const[cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  function handleAddItemToCart(id) {
  const inventoryItem = inventory.find((item) => item.id === id);

  if (!inventoryItem) {
    console.error('cart error: item not found');
    return;
  }

  const itemToUpdate = cart.find((item) => item.id === id);

  let updatedCartItem;

  if (itemToUpdate) {
    updatedCartItem = {
      ...itemToUpdate,
      itemCount: itemToUpdate.itemCount + 1,
    };
  } else {
    updatedCartItem = { ...inventoryItem, itemCount: 1 };
  }

  setCart([
    ...cart.filter((item) => item.id !== id),
    updatedCartItem
  ]);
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
function handleOpenCart() {
  if (!isCartOpen) {
    setIsCartOpen(true);
  }
}

function handleCloseCart() {
  if (isCartOpen) {
    setIsCartOpen(false);
  }
}

return (
  <>
    <Header cart={cart} handleOpenCart={handleOpenCart} />
    <main>
      <ProductList
        inventory={inventory}
        handleAddItemToCart={handleAddItemToCart}></ProductList>
      {/*`isCartOpen has to be true for the cart to be rendered*/}
      {isCartOpen && (
    <Cart
      cart={cart}
      setCart={setCart} 
      handleCloseCart={handleCloseCart}
    /> )}
    </main>
    <footer>
      <p>
        Made with ❤️ | &copy; {year}{' '}
        <a href="https://codethedream.org/">CTD </a>
      </p>
    </footer>
  </>
  );
}

export default App;