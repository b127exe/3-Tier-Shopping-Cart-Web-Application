import { orderApi } from '@/services/order-api';
import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { toast } from 'sonner';

interface CartItem {
  id: string;
  name: string;
  description?: string;
  sale_price: number;
  price: number;
  image_url: string;
  category_name?: string;
  quantity: number;
  unit_price: number;
  total: number;
}

interface CustomerInfo {
  name: string;
  email?: string;
  phone?: string;
}

interface CartContextType {
  items: CartItem[];
  customerInfo: CustomerInfo;
  isCartOpen: boolean;
  addItem: (product: Omit<CartItem, 'quantity' | 'total'>) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  updateCustomerInfo: (info: CustomerInfo) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  getCartTotal: () => number;
  getItemCount: () => number;
  placeOrder: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('cartItems');
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  const [customerInfo, setCustomerInfo] = useState<CustomerInfo>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('customerInfo');
      return saved ? JSON.parse(saved) : { name: '' };
    }
    return { name: '' };
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  // Save to localStorage whenever items or customerInfo changes
  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    localStorage.setItem('customerInfo', JSON.stringify(customerInfo));
  }, [customerInfo]);

  const addItem = (product: Omit<CartItem, 'quantity' | 'total'>) => {
    setItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      
      if (existingItem) {
        // Update quantity if item already exists
        return prevItems.map(item =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
                total: (item.quantity + 1) * item.unit_price
              }
            : item
        );
      } else {
        // Add new item
        const newItem: CartItem = {
          ...product,
          quantity: 1,
          total: product.unit_price
        };
        return [...prevItems, newItem];
      }
    });
    
    toast.success(`${product.name} added to cart!`);
    openCart(); // Open drawer when item is added
  };

  const removeItem = (id: string) => {
    setItems(prevItems => prevItems.filter(item => item.id !== id));
    toast.success('Item removed from cart');
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity < 1) {
      removeItem(id);
      return;
    }

    setItems(prevItems =>
      prevItems.map(item =>
        item.id === id
          ? {
              ...item,
              quantity,
              total: quantity * item.unit_price
            }
          : item
      )
    );
  };

  const updateCustomerInfo = (info: CustomerInfo) => {
    setCustomerInfo(info);
  };

  const clearCart = () => {
    setItems([]);
    toast.success('Cart cleared');
  };

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const getCartTotal = () => {
    return items.reduce((total, item) => Number(total) + Number(item.total), 0);
  };

  const getItemCount = () => {
    return items.reduce((count, item) => count + item.quantity, 0);
  };

  const placeOrder = async () => {
    if (!customerInfo.name.trim()) {
      toast.error('Please enter customer name');
      return;
    }

    if (items.length === 0) {
      toast.error('Cart is empty');
      return;
    }

    const orderData = {
      customer_name: customerInfo.name,
      customer_email: customerInfo.email || '',
      customer_phone: customerInfo.phone || '',
      products: items.map(item => ({
        product_id: item.id,
        qty: item.quantity,
        unit_price: item.unit_price,
        total: item.total
      })),
      grand_total: getCartTotal()
    };

    try {
      const response = await orderApi.createOrder(orderData);
      
      if (response.data.success) {
        toast.success('Order placed successfully!');
        clearCart();
        closeCart();
      }
    } catch (error: any) {
      toast.error('Failed to place order. Please try again.');
    }
  };

  return (
    <CartContext.Provider
      value={{
        items,
        customerInfo,
        isCartOpen,
        addItem,
        removeItem,
        updateQuantity,
        updateCustomerInfo,
        clearCart,
        openCart,
        closeCart,
        getCartTotal,
        getItemCount,
        placeOrder
      }}
    >
      {children}
    </CartContext.Provider>
  );
};