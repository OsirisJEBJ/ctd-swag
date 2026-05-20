export function getCartPrice(cartItems) {
  return cartItems.reduce((total, item) => {
    return total + (item.price * item.itemCount);
  }, 0);
}

// Hypothetical custom hook - not currently implemented in CTD Swag
export function useCart(initialCart = []) {
  const [cart, setCart] = useState(initialCart);
  const [isLoading, setIsLoading] = useState(false);
  
  const updateQuantity = (id, newCount) => {
    setCart(prev => prev.map(item => 
      item.id === id ? {...item, itemCount: newCount} : item
    ));
  };
  
  const total = getCartPrice(cart); 
  
  return { cart, setCart, updateQuantity, total, isLoading, setIsLoading };
}

// Simplified component
function Cart() {
  const { cart, updateQuantity, total } = useCart();
  
  // Much cleaner component code
}