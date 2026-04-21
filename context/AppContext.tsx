import { createContext, useContext, useState } from "react";

const AppContext = createContext<any>(null);

export const AppProvider = ({ children }: any) => {
  const [cart, setCart] = useState<any[]>([]);
  const [wishlist, setWishlist] = useState<any[]>([]);
  const [history, setHistory] = useState<any[]>([]);
  const [darkMode, setDarkMode] = useState(false);

  //  CART
  const addToCart = (product: any) => {
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const updateQuantity = (id: number, amount: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, qty: item.qty + amount }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const clearCart = () => setCart([]);

  //  WISHLIST
  const addToWishlist = (product: any) => {
    if (!wishlist.find((item) => item.id === product.id)) {
      setWishlist([...wishlist, product]);
    }
  };

  const removeFromWishlist = (id: number) => {
    setWishlist(wishlist.filter((item) => item.id !== id));
  };

  //  HISTORY
  const generateID = () => {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numbers = "0123456789";

    const randLetter = () =>
      letters[Math.floor(Math.random() * letters.length)];
    const randNumber = () =>
      numbers[Math.floor(Math.random() * numbers.length)];

    return (
      randLetter() +
      randLetter() +
      randLetter() +
      randNumber() +
      randNumber() +
      randNumber()
    );
  };

  const checkout = () => {
    if (cart.length === 0) return;

    const newTransaction = {
      id: generateID(),
      items: cart,
      total: cart.reduce((sum, item) => sum + item.price * item.qty, 0),
      date: new Date().toLocaleString(),
    };

    setHistory([newTransaction, ...history]);
    clearCart();
  };

  //  DARK MODE
  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <AppContext.Provider
      value={{
        cart,
        wishlist,
        history,
        darkMode,
        addToCart,
        updateQuantity,
        addToWishlist,
        removeFromWishlist,
        checkout,
        toggleDarkMode,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);