import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CartService, CartItem, Auth, ApiService } from '../../../core/services';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-cart-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './cart-page.html',
  styleUrls: ['./cart-page.css'],
})
export class CartPage implements OnInit, OnDestroy {
  cart: CartItem[] = [];
  taxRate = 0.18;
  private subscription = new Subscription();

  constructor(
    private cartService: CartService,
    private auth: Auth,
    private api: ApiService
  ) {}

  ngOnInit() {
    this.cart = this.cartService.getCart();
    this.subscription.add(
      this.cartService.cart$.subscribe(cart => {
        this.cart = cart;
      })
    );
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

  get subtotal(): number {
    return this.cartService.subtotal();
  }

  get tax(): number {
    return this.cartService.tax(this.taxRate);
  }

  get total(): number {
    return this.cartService.total(this.taxRate);
  }

  updateQuantity(item: CartItem, quantity: number) {
    this.cartService.updateQuantity(item.id, quantity);
  }

  remove(item: CartItem) {
    this.cartService.remove(item.id);
  }

  proceedToCheckout() {
    if (this.cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    const user = this.auth.currentUser;
    if (!user) {
      alert('Please login to complete your purchase');
      return;
    }
    
    // Call backend to send confirmation email
    if (confirm(`Proceed to checkout with total ₹${this.total.toLocaleString()}?`)) {
      const orderData = {
        email: user.email,
        items: this.cart,
        total: this.total
      };

      this.api.post('orders/confirm', orderData).subscribe({
        next: (res: any) => {
          this.cartService.clear();
          alert(res.message || 'Order placed successfully! Check your email.');
        },
        error: (err) => {
          console.error('Order failed:', err);
          alert('Failed to process order. Please try again.');
        }
      });
    }
  }
}
