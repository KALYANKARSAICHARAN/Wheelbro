import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface CartItem {
  id: number;
  name: string;
  brand: string;
  price: number;
  image: string;
  quantity: number;
  type: string;
  specs: string;
  [key: string]: any;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems: CartItem[] = [];
  private cartSubject = new BehaviorSubject<CartItem[]>([]);
  private cartCountSubject = new BehaviorSubject<number>(0);

  public cart$ = this.cartSubject.asObservable();
  public cartCount$ = this.cartCountSubject.asObservable();

  constructor() {
    this.updateObservables();
  }

  private updateObservables(): void {
    this.cartSubject.next(this.cartItems);
    this.cartCountSubject.next(this.getCartCount());
  }

  getCart(): CartItem[] {
    return this.cartItems;
  }

  addToCart(item: CartItem): void {
    const existing = this.cartItems.filter(i => i.id === item.id)[0];

    if (existing) {
      existing.quantity += item.quantity;
    } else {
      this.cartItems.push({ ...item });
    }
    this.updateObservables();
  }

  add(item: CartItem): void {
    this.addToCart(item);
  }

  updateQuantity(itemId: number, quantity: number): void {
    const item = this.cartItems.find(i => i.id === itemId);
    if (item) {
      item.quantity = Math.max(1, quantity);
    }
    this.updateObservables();
  }

  remove(itemId: number): void {
    this.cartItems = this.cartItems.filter(item => item.id !== itemId);
    this.updateObservables();
  }

  clear(): void {
    this.cartItems = [];
    this.updateObservables();
  }

  getCartCount(): number {
    return this.cartItems.reduce((count: number, item: CartItem) => count + item.quantity, 0);
  }

  subtotal(): number {
    return this.cartItems.reduce((total: number, item: CartItem) => total + item.price * item.quantity, 0);
  }

  tax(taxRate: number): number {
    return this.subtotal() * taxRate;
  }

  total(taxRate: number): number {
    return this.subtotal() + this.tax(taxRate);
  }
}