import {useState} from 'react';
import {useEffect} from 'react';
import './App.css';
//import inventoryData from './assets/inventory.json';
import Header from './shared/layout/Header'
import Footer from './shared/layout/Footer';
import ProductList from './features/ProductList/ProductList';
import Cart from './features/Cart/Cart';
import AuthDialog from "./features/Auth/AuthDialog";
import LoginForm from "./features/Auth/LoginForm";
import RegisterForm from "./features/Auth/RegisterForm";


function App() {
  const [inventory, setInventory] = useState([]);
  const baseUrl = import.meta.env.VITE_API_BASE_URL;
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthFormOpen, setIsAuthFormOpen] = useState(false);

  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [user, setUser] = useState({});
  const [authError, setAuthError] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [isCartSyncing, setIsCartSyncing] = useState(false);
  const [cartError, setCartError] = useState('');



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



  async function handleAuthenticate(credentials) {
  const options = {
    method: 'POST',
    credentials: "include",
    body: JSON.stringify(credentials),
    headers: { 'Content-Type': 'application/json' },
  };
  try {
    setIsAuthenticating(true);
    setAuthError('');

    const resp = await fetch(`${baseUrl}/auth/login`, options);
    if (!resp.ok) {
      //status will be 401 if authentication fails
      //we want to handle it differently than other errors
      if (resp.status === 401) {
        setAuthError("Login failed: invalid email or password");
      }
      throw new Error(resp.status);
    }
    const userData = await resp.json();
    //assigning an new object that's more convenient to work with
    setUser({...userData.user});
setCart(
  userData.cartItems.map(item => ({
    ...item,
    itemCount: item.quantity
  }))
);
    setIsAuthenticating(false)
    setIsAuthFormOpen(false);
    console.log("USER AFTER LOGIN:", userData);
  } catch (error) {
    console.dir(error);
    setIsAuthenticating(false);
  }
}

function handleOpenAuthDialog(mode) {
  setIsRegistering(mode === "register");
  setIsAuthFormOpen(true);
}

async function handleRegister(credentials) {
  const options = {
    method: "POST",
    credentials: "include",
    body: JSON.stringify(credentials),
    headers: { "Content-Type": "application/json" },
  };

  try {
    setIsAuthenticating(true);
    setAuthError("");

    const resp = await fetch(`${baseUrl}/auth/register`, options);

    if (!resp.ok) {
      const errorData = await resp.json();
      setAuthError(errorData.error || "Registration failed");
      throw new Error(resp.status);
    }

    const userData = await resp.json();

    setUser({ ...userData.user, token: userData.token });
    setCart(
     userData.cartItems.map(item => ({
    ...item,
    itemCount: item.quantity
  }))
);
    setIsAuthenticating(false);
    setIsAuthFormOpen(false);

  } catch (err) {
    console.log(err.message);
    setIsAuthenticating(false);
  }
}



async function handleAddItemToCart(id) {
  const inventoryItem = inventory.find((item) => item.id === id);
  if (!inventoryItem) {
    console.error("cart error: item not found");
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

  //  Actualización optimista del estado local
  setCart([...cart.filter((item) => item.id !== id), updatedCartItem]);

  //  Si el usuario no está logeado, salimos (solo local)
  if (!user.id) return;

  // Enviar al backend para persistir
  const payload = {
    userId: user.id,
    productId: updatedCartItem.productId || updatedCartItem.id,
    quantity: updatedCartItem.itemCount,
  };

  const options = {
    method: "POST",
    credentials: "include",
    body: JSON.stringify(payload),
    headers: {
      "Content-Type": "application/json",
    },
  };

  try {
    const resp = await fetch(`${baseUrl}/cart`, options);
    if (!resp.ok) {
      const failData = await resp.json();
      console.error("Cart sync failed:", failData);
      // rollback si falla
      setCart([
        ...cart.filter((item) => item.id !== id),
        { ...updatedCartItem, itemCount: updatedCartItem.itemCount - 1 },
      ]);
    }
  } catch (error) {
    console.error("Error syncing cart:", error);
    // rollback si hay error de red
    setCart([
      ...cart.filter((item) => item.id !== id),
      { ...updatedCartItem, itemCount: updatedCartItem.itemCount - 1 },
    ]);
  }
}


  


async function handleSyncCart(workingCart) {
  if (!user.id) {
    setCart(workingCart);
    return;
  }
  setIsCartSyncing(true);
  const options = {
    method: 'PATCH',
    credentials: "include",
    body: JSON.stringify({
  cartItems: workingCart.map(item => ({
    userId: user.id,
    productId: item.productId || item.id,
    quantity: item.itemCount
  }))
}),
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${user.token}`,
    },
  };
  try {
    const resp = await fetch(`${baseUrl}/cart`, options);
    if (!resp.ok) {
      console.log('resp not okay');
      if (resp.status === 401) {
        throw new Error('Not authorized. Please log in.');
      }
      const cartData = await resp.json();
      //cartData.error on all other errors from this endpoint
      if (cartData.error) {
        throw new Error(cartData.error);
      }
      //catch-all
      throw new Error('Error occurred while syncing');
    }
    const cartData = await resp.json();
    setCart(
    cartData.map(item => ({
    ...item,
    itemCount: item.quantity
  }))
);
    //clean up state variables
    setIsCartSyncing(false);
    setCartError('');
  } catch (error) {
    setCartError(error.message);
    setIsCartSyncing(false);
  }
}


//  function promoteItem() {
//    return (
//      <ProductCard
//        baseName="Limited Edition Tee!"
//        baseDescription="Special limited edition neon green shirt with a metallic Code the Dream Logo shinier than the latest front-end framework! Signed by the legendary Frank!"
//      />
//    );
//  }

// function addItemToCart(item) {
//  setCart([...cart, item]);
// } 
// function removeItemFromCart(id) {
//  const updatedCart = cart.filter((item) => item.id !== id);
//  setCart([...updatedCart]);
// }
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


function handleCloseAuthForm() {
  setIsAuthFormOpen(false);
}

function handleLogout() {
  setUser({});
  setCart([]);
  setAuthError('');
}


return (
  <>
    <Header 
    cart={cart} 
    handleOpenCart={handleOpenCart}
    handleOpenAuthDialog={handleOpenAuthDialog}
    handleLogout={handleLogout} 
    user={user}
    />
    {isAuthFormOpen && (
  <AuthDialog onClose={handleCloseAuthForm}>
    {isRegistering ? (
      <RegisterForm
        handleRegister={handleRegister}
        authError={authError}
        isAuthenticating={isAuthenticating}
        handleCloseAuthForm={handleCloseAuthForm}
      />
    ) : (
      <LoginForm
        handleAuthenticate={handleAuthenticate}
        authError={authError}
        isAuthenticating={isAuthenticating}
        handleCloseAuthForm={handleCloseAuthForm}
      />
    )}
  </AuthDialog>

)}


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
      handleSyncCart={handleSyncCart}
      isCartSyncing={isCartSyncing}
    /> )}
    </main>
    <Footer />
  </>
  );
}

export default App;