import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCTS } from '../data/products';

const StoreContext = createContext(null);

const readLS = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw !== null ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => readLS('lumen_cart', []));
  const [wishlist, setWishlist] = useState(() => readLS('lumen_wishlist', []));
  const [user, setUser] = useState(() => readLS('lumen_user', null));
  const [users, setUsers] = useState(() =>
    readLS('lumen_users', [
      { name: 'Store Admin', email: 'admin@lumen.com', password: 'admin123', role: 'admin' },
      { name: 'Alex Morgan', email: 'demo@lumen.com', password: 'demo123', role: 'customer' },
    ])
  );
  const [orders, setOrders] = useState(() => readLS('lumen_orders', []));
  const [deletedIds, setDeletedIds] = useState(() => readLS('lumen_deleted', []));
  const [extraProducts, setExtraProducts] = useState(() => readLS('lumen_extra', []));
  const [toasts, setToasts] = useState([]);

  useEffect(() => localStorage.setItem('lumen_cart', JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem('lumen_wishlist', JSON.stringify(wishlist)), [wishlist]);
  useEffect(() => localStorage.setItem('lumen_user', JSON.stringify(user)), [user]);
  useEffect(() => localStorage.setItem('lumen_users', JSON.stringify(users)), [users]);
  useEffect(() => localStorage.setItem('lumen_orders', JSON.stringify(orders)), [orders]);
  useEffect(() => localStorage.setItem('lumen_deleted', JSON.stringify(deletedIds)), [deletedIds]);
  useEffect(() => localStorage.setItem('lumen_extra', JSON.stringify(extraProducts)), [extraProducts]);

  const toast = useCallback((msg, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, msg, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);

  const products = useMemo(
    () => [...PRODUCTS.filter((p) => !deletedIds.includes(p.id)), ...extraProducts],
    [deletedIds, extraProducts]
  );

  const getProduct = useCallback((id) => products.find((p) => p.id === String(id)), [products]);

  // drop cart / wishlist entries that reference removed products
  useEffect(() => {
    setCart((c) => c.filter((i) => getProduct(i.id)));
    setWishlist((w) => w.filter((id) => getProduct(id)));
  }, [getProduct]);

  // ---------- Cart ----------
  const addToCart = useCallback((id, qty = 1) => {
    setCart((c) => {
      const existing = c.find((i) => i.id === id);
      if (existing) return c.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i));
      return [...c, { id, qty }];
    });
  }, []);

  const updateQty = useCallback((id, qty) => {
    setCart((c) =>
      qty < 1 ? c.filter((i) => i.id !== id) : c.map((i) => (i.id === id ? { ...i, qty } : i))
    );
  }, []);

  const removeFromCart = useCallback((id) => setCart((c) => c.filter((i) => i.id !== id)), []);
  const clearCart = useCallback(() => setCart([]), []);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartSubtotal = cart.reduce((s, i) => s + (getProduct(i.id)?.price ?? 0) * i.qty, 0);

  // ---------- Wishlist ----------
  const toggleWishlist = useCallback(
    (id) => {
      setWishlist((w) => {
        const has = w.includes(id);
        toast(has ? 'Removed from wishlist' : 'Added to wishlist', has ? 'info' : 'success');
        return has ? w.filter((x) => x !== id) : [...w, id];
      });
    },
    [toast]
  );

  const wishlistProducts = wishlist.map(getProduct).filter(Boolean);

  // ---------- Auth ----------
  const login = useCallback((email, password) => {
    const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!found) return { ok: false, error: 'No account found with this email.' };
    if (found.password !== password) return { ok: false, error: 'Incorrect password. Please try again.' };
    setUser({ name: found.name, email: found.email, role: found.role });
    return { ok: true, user: found };
  }, [users]);

  const register = useCallback(
    (name, email, password) => {
      if (users.some((u) => u.email.toLowerCase() === email.toLowerCase()))
        return { ok: false, error: 'An account with this email already exists.' };
      const nu = { name, email, password, role: 'customer' };
      setUsers((u) => [...u, nu]);
      setUser({ name, email, role: 'customer' });
      return { ok: true };
    },
    [users]
  );

  const logout = useCallback(() => setUser(null), []);

  const updateProfile = useCallback(
    (data) => {
      if (!user) return;
      const updated = { ...user, ...data };
      setUser(updated);
      setUsers((us) => us.map((u) => (u.email === user.email ? { ...u, ...data } : u)));
    },
    [user]
  );

  // ---------- Orders ----------
  const placeOrder = useCallback(({ email, name, address, items, total }) => {
    const id = 'LMN-' + Math.floor(100000 + Math.random() * 900000);
    const order = {
      id,
      date: new Date().toISOString(),
      email,
      name,
      address,
      items,
      total,
      status: 'Processing',
    };
    setOrders((o) => [order, ...o]);
    setCart([]);
    return order;
  }, []);

  // ---------- Catalog management (admin) ----------
  const deleteProduct = useCallback((id) => {
    setDeletedIds((d) => [...d, id]);
  }, []);

  const addProduct = useCallback((data) => {
    const id = 'p' + Date.now();
    const product = {
      id,
      rating: 4.5,
      reviews: 0,
      badge: 'New',
      oldPrice: null,
      featured: false,
      createdAt: Number(new Date().toISOString().slice(0, 10).replaceAll('-', '')),
      ...data,
      price: Number(data.price),
      stock: Number(data.stock) || 10,
    };
    setExtraProducts((p) => [product, ...p]);
    return product;
  }, []);

  const value = {
    products,
    getProduct,
    cart,
    addToCart,
    updateQty,
    removeFromCart,
    clearCart,
    cartCount,
    cartSubtotal,
    wishlist,
    wishlistProducts,
    toggleWishlist,
    user,
    users,
    login,
    register,
    logout,
    updateProfile,
    orders,
    placeOrder,
    deleteProduct,
    addProduct,
    toasts,
    toast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
};
