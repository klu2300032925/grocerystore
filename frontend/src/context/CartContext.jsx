import React, { createContext, useState, useContext, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [orderHistory, setOrderHistory] = useState([]);

  // Load Cart Items
  useEffect(() => {
    const savedCart = localStorage.getItem('freshlykart_cart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, []);

  // Save Cart Items
  useEffect(() => {
    localStorage.setItem('freshlykart_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Load Order History
  useEffect(() => {
    const savedOrders = localStorage.getItem('freshlykart_orders');
    if (savedOrders) {
        setOrderHistory(JSON.parse(savedOrders));
    }
  }, []);


  const getItemQuantity = (id) => {
    return cartItems.find(item => item.id === id)?.quantity || 0;
  };

  const addToCart = (product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevItems, { id: product.id, quantity: 1, product: { ...product } }]; 
    });
  };

  const removeFromCart = (productId) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === productId);

      if (!existingItem) return prevItems;

      if (existingItem.quantity === 1) {
        return prevItems.filter(item => item.id !== productId);
      } else {
        return prevItems.map(item => 
          item.id === productId 
            ? { ...item, quantity: item.quantity - 1 } 
            : item
        );
      }
    });
  };

  const removeItem = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  };

  const getCartItemsCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };
  
  // Function to submit and save the completed order
  const processCheckout = () => {
    if (cartItems.length === 0) return { success: false };
    
    const deliveryFee = 40;
    const subtotal = getCartTotal();
    const total = subtotal + deliveryFee;
    
    // CHANGE IS HERE: Use toISOString to capture full timestamp (Date and Time)
    const newOrder = {
        id: orderHistory.length + 1,
        date: new Date().toISOString(), // Saves full timestamp
        status: 'Delivered', 
        total: total,
        items: cartItems.map(item => ({
            name: item.product.name,
            price: item.product.price,
            quantity: item.quantity,
            unit: item.product.unit, 
        }))
    };
    
    // 1. Update history state and localStorage
    const updatedHistory = [newOrder, ...orderHistory];
    setOrderHistory(updatedHistory);
    localStorage.setItem('freshlykart_orders', JSON.stringify(updatedHistory));

    // 2. Clear the active cart
    clearCart();

    return { success: true, orderId: newOrder.id };
  };


  const value = {
    cartItems,
    getItemQuantity,
    addToCart,
    removeFromCart, 
    removeItem, 
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartItemsCount,
    orderHistory, 
    processCheckout,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};