import { Component, inject, OnInit, signal } from '@angular/core';
import { CartService, CartItem } from '../../services/cart.service';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http'; 

type ShopItem = Omit<CartItem, 'quantity'>;

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './shop.component.html',
  styleUrls: ['./shop.component.scss']
})
export class ShopComponent implements OnInit { 
  private cartService = inject(CartService);
  private http = inject(HttpClient);
  
  shopItems$ = signal<ShopItem[]>([]);
  loading$ = signal(true);
  error$ = signal(false);

  // New Signal: Tracks which item ID is currently showing the confirmation message
  private itemConfirmedId = signal<number | null>(null);

  ngOnInit(): void {
    this.http.get<ShopItem[]>('assets/shop-items.json').subscribe({
      next: (data) => {
        this.shopItems$.set(data);
        this.loading$.set(false);
      },
      error: (err) => {
        console.error('Failed to load shop items:', err);
        this.error$.set(true);
        this.loading$.set(false);
      }
    });
  }

  // Helper method to check if the confirmation message should be shown for a specific item
  isItemConfirmed(itemId: number): boolean {
    return this.itemConfirmedId() === itemId;
  }

  addToCart(item: ShopItem): void {
    this.cartService.addItemToCart(item);

    // 1. Show the confirmation message for this item
    this.itemConfirmedId.set(item.id);

    // 2. Hide the confirmation message after 1.5 seconds
    setTimeout(() => {
      // Only hide it if it's still showing the current item's confirmation
      if (this.itemConfirmedId() === item.id) {
        this.itemConfirmedId.set(null);
      }
    }, 1500); // 1.5 seconds
  }
}