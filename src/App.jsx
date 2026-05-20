import {useState} from 'react';
import {useEffect} from 'react';
import './App.css';
import inventoryData from './assets/inventory.json';
import Header from './shared/layout/Header'
import Footer from './shared/layout/Footer';
import ProductList from './features/ProductList/ProductList';
import ProductCard from './features/ProductList/ProductCard';
import Cart from './features/Cart/Cart';

function App() {
  const [inventory, setInventory] = useState([]);
  const baseUrl = import.meta.env.VITE_API_BASE_URL;


useEffect(() => {
  (async () => {
    try {
      const resp = await fetch(`${baseUrl}/products`);
      if (!resp.ok) {
        throw new Error(resp.status);
      }
      const products = await resp.json();
      console.log(products);
      setInventory([...products]);
    } catch (error) {
      console.error(error);
    }
  })();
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
    <Footer />
  </>
  );
}

export default App;