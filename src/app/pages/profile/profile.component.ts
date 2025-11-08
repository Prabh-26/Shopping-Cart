import { Component, inject } from '@angular/core';
import { CartService, CartItem } from '../../services/cart.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss',
})
export class ProfileComponent {
  private cartService = inject(CartService);

  wallet$ = this.cartService.wallet$;
  cartItems$ = this.cartService.cartItems$;
  cartTotal$ = this.cartService.cartTotal$;

  checkout(): void {
    const success = this.cartService.checkoutCart();
    if (success) {
      alert(`Transaction successful! New Balance: $${this.wallet$()}`);
    } else {
      alert('Checkout failed: Insufficient funds.');
    }
  }

  removeItem(itemId: number): void {
    this.cartService.removeItem(itemId);
  }
}