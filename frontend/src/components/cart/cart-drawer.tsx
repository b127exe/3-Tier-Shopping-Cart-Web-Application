import { useState } from 'react';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  ShoppingCart, 
  X, 
  Plus, 
  Minus, 
  Trash2, 
  User,
  Package,
  DollarSign
} from "lucide-react";
import { useCart } from '@/contexts/cart-context';
import { toast } from 'sonner';
import { formatPrice } from '@/lib/utils';

const CartDrawer = () => {
  const { 
    items, 
    customerInfo, 
    isCartOpen, 
    updateQuantity, 
    removeItem, 
    updateCustomerInfo, 
    getCartTotal, 
    getItemCount,
    placeOrder,
    openCart,
    closeCart,
    clearCart
  } = useCart();

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleQuantityChange = (id: string, change: number) => {
    const item = items.find(item => item.id === id);
    if (item) {
      const newQuantity = item.quantity + change;
      if (newQuantity >= 1) {
        updateQuantity(id, newQuantity);
      }
    }
  };

  const handlePlaceOrder = async () => {
    setIsSubmitting(true);
    try {
      await placeOrder();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCustomerInfoChange = (field: keyof typeof customerInfo, value: string) => {
    updateCustomerInfo({
      ...customerInfo,
      [field]: value
    });
  };

  return (
    <>
      <Button 
        variant="ghost" 
        size="icon" 
        className="relative"
        onClick={openCart}
      >
        <ShoppingCart className="h-5 w-5" />
        {getItemCount() > 0 && (
          <Badge 
            className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-xs"
            variant="destructive"
          >
            {getItemCount()}
          </Badge>
        )}
      </Button>

      <Drawer open={isCartOpen} onOpenChange={closeCart}>
        <DrawerContent className="h-[85vh] max-h-[85vh]">
          <div className="mx-auto w-full max-w-6xl">
            <DrawerHeader className="text-left">
              <div className="flex items-center justify-between">
                <div>
                  <DrawerTitle className="text-2xl">Shopping Cart</DrawerTitle>
                  <DrawerDescription>
                    {getItemCount()} item{getItemCount() !== 1 ? 's' : ''} in your cart
                  </DrawerDescription>
                </div>
                <DrawerClose asChild>
                  <Button variant="ghost" size="icon">
                    <X className="h-4 w-4" />
                  </Button>
                </DrawerClose>
              </div>
            </DrawerHeader>

            <div className="p-6 overflow-y-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="flex items-center gap-2">
                    <Package className="h-5 w-5" />
                    <h3 className="text-lg font-semibold">Products ({getItemCount()})</h3>
                  </div>

                  {items.length === 0 ? (
                    <div className="text-center py-12">
                      <ShoppingCart className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                      <p className="text-muted-foreground">Your cart is empty</p>
                      <Button variant="outline" className="mt-4" onClick={closeCart}>
                        Continue Shopping
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {items.map((item) => (
                        <div key={item.id} className="flex gap-4 p-4 border rounded-lg">
                          <div className="flex-shrink-0">
                            <div className="h-20 w-20 rounded-md overflow-hidden bg-gray-100">
                              <img
                                src={item.image_url}
                                alt={item.name}
                                className="h-full w-full object-cover"
                              />
                            </div>
                          </div>

                          <div className="flex-1">
                            <div className="flex justify-between items-start">
                              <div>
                                <h4 className="font-medium line-clamp-1">{item.name}</h4>
                                <p className="text-sm text-muted-foreground">
                                  {formatPrice(item.unit_price)} each
                                </p>
                              </div>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => removeItem(item.id)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>

                            <div className="flex items-center justify-between mt-4">
                              <div className="flex items-center gap-2">
                                <Button
                                  variant="outline"
                                  size="icon"
                                  className="h-8 w-8"
                                  onClick={() => handleQuantityChange(item.id, -1)}
                                  disabled={item.quantity <= 1}
                                >
                                  <Minus className="h-3 w-3" />
                                </Button>
                                <span className="w-12 text-center font-medium">
                                  {item.quantity}
                                </span>
                                <Button
                                  variant="outline"
                                  size="icon"
                                  className="h-8 w-8"
                                  onClick={() => handleQuantityChange(item.id, 1)}
                                >
                                  <Plus className="h-3 w-3" />
                                </Button>
                              </div>
                              <div className="text-right">
                                <div className="font-bold">{formatPrice(item.total)}</div>
                                <div className="text-xs text-muted-foreground">
                                  {item.quantity} × {formatPrice(item.unit_price)}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <User className="h-5 w-5" />
                      <h3 className="text-lg font-semibold">Customer Information</h3>
                    </div>
                    
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm font-medium mb-1 block">
                          Name *
                        </label>
                        <Input
                          placeholder="Enter customer name"
                          value={customerInfo.name}
                          onChange={(e) => handleCustomerInfoChange('name', e.target.value)}
                          required
                        />
                      </div>
                      
                      <div>
                        <label className="text-sm font-medium mb-1 block">
                          Email
                        </label>
                        <Input
                          type="email"
                          placeholder="customer@example.com"
                          value={customerInfo.email || ''}
                          onChange={(e) => handleCustomerInfoChange('email', e.target.value)}
                        />
                      </div>
                      
                      <div>
                        <label className="text-sm font-medium mb-1 block">
                          Phone
                        </label>
                        <Input
                          type="tel"
                          placeholder="+1 (555) 123-4567"
                          value={customerInfo.phone || ''}
                          onChange={(e) => handleCustomerInfoChange('phone', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 border-t pt-6">
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-semibold">Order Summary</h3>
                    </div>

                    <div className="space-y-3">
                      {/* <div className="flex justify-between">
                        <span className="text-muted-foreground">Shipping</span>
                        <span>Free</span>
                      </div> */}

                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Grand Total</span>
                        <span>{formatPrice(getCartTotal())}</span>
                      </div>
                      
                      {/* <div className="flex justify-between">
                        <span className="text-muted-foreground">Tax (10%)</span>
                        <span>{formatPrice(getCartTotal() * 0.1)}</span>
                      </div>
                      
                      <div className="border-t pt-3">
                        <div className="flex justify-between text-lg font-bold">
                          <span>Total</span>
                          <span>{formatPrice(getCartTotal() * 1.1)}</span>
                        </div>
                      </div> */}
                    </div>

                    <Button
                      className="w-full"
                      size="lg"
                      onClick={handlePlaceOrder}
                      disabled={items.length === 0 || isSubmitting || !customerInfo.name.trim()}
                    >
                      {isSubmitting ? 'Processing...' : `Place Order - ${formatPrice(getCartTotal())}`}
                    </Button>
                    
                    <div className="text-xs text-center text-muted-foreground">
                      By placing your order, you agree to our Terms of Service
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <DrawerFooter className="border-t">
              <div className="flex justify-between items-center w-full">
                <div>
                  <div className="text-sm text-muted-foreground">
                    Total: <span className="font-bold text-foreground">{formatPrice(getCartTotal())}</span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {getItemCount()} item{getItemCount() !== 1 ? 's' : ''}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={closeCart}>
                    Continue Shopping
                  </Button>
                  <Button 
                    variant="destructive" 
                    onClick={() => {
                      if (items.length > 0 && window.confirm('Are you sure you want to clear the cart?')) {
                        clearCart();
                      }
                    }}
                    disabled={items.length === 0}
                  >
                    Clear Cart
                  </Button>
                </div>
              </div>
            </DrawerFooter>
          </div>
        </DrawerContent>
      </Drawer>
    </>
  );
};

export default CartDrawer;