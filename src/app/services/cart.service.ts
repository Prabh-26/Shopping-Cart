import { Injectable, signal, computed } from '@angular/core';

export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private wallet = signal(1000);
  private cartItems = signal<CartItem[]>([]);

  wallet$ = this.wallet.asReadonly();
  cartItems$ = this.cartItems.asReadonly();

  cartTotal$ = computed(() => {
    return this.cartItems().reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  });

  addItemToCart(item: Omit<CartItem, 'quantity'>): void {
    this.cartItems.update(items => {
      const existingItem = items.find(i => i.id === item.id);

      if (existingItem) {
        return items.map(i =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      } else {
        return [...items, { ...item, quantity: 1 }];
      }
    });
  }

  checkoutCart(): boolean {
    const total = this.cartTotal$();
    const currentWallet = this.wallet$();

    if (currentWallet >= total) {
      this.wallet.set(currentWallet - total);
      this.cartItems.set([]); 
      return true;
    } else {
      return false;
    }
  }

  removeItem(itemId: number): void {
    this.cartItems.update(items => items.filter(i => i.id !== itemId));
  }
}