import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { WishlistService } from '../../../core/services/wishlist';
import { CartService } from '../../../core/services/cart';
@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './card.html',
  styleUrls: ['./card.css']
})
export class Card {
  @Input() item: any;
  @Input() showCart = true;
  @Input() showCompare = false;
  @Input() showWishlist = true;
  @Input() quantity = 1;
  @Input() showAddToCart = true;
  @Input() showQuantityControls = true;
  @Input() aiRecommendation: any = null;

  wishlist = inject(WishlistService);
  cartService = inject(CartService);

  toggleWishlist() {
    if (this.wishlist.isInWishlist(this.item)) {
      this.wishlist.remove(this.item);
    } else {
      this.wishlist.add(this.item);
    }
  }

  addToCart() {
    if (!this.showCart || !this.item) return;

    const cartItem = {
      id: this.item.id,
      name: this.item.name,
      brand: this.item.brand,
      price: this.item.price,
      image: this.item.image || this.item.images?.[0],
      quantity: this.quantity,
      type: this.item.type,
      category: this.item.category,
      specs: this.item.specs || this.item.engine || this.item.fuel || ''
    };

    this.cartService.addToCart(cartItem);
  }

  isInWishlist(): boolean {
    return this.wishlist.isInWishlist(this.item);
  }

  getItemImage(): string {
    return this.item.image || this.item.images?.[0] || 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=600&auto=format&fit=crop';
  }

  getItemSpecs(): string {
    if (this.item.specs) {
      if (typeof this.item.specs === 'object') {
        return this.item.specs.engine || this.item.specs.fuel || 'Details available';
      }
      return this.item.specs;
    }
    if (this.item.type === 'bike') {
      return `${this.item.engine || 'N/A'} • ${this.item.mileage || 'N/A'}`;
    } else if (this.item.type === 'car') {
      return `${this.item.fuel || 'N/A'} • ${this.item.transmission || 'N/A'} • ${this.item.seating || 'N/A'} seats`;
    }
    return this.item.category || '';
  }

  // AI Recommendation methods
  getRecommendationClass(): string {
    if (!this.aiRecommendation) return '';
    const score = this.aiRecommendation.matchScore || 0;
    if (score >= 8) return 'ai-excellent';
    if (score >= 6) return 'ai-good';
    if (score >= 4) return 'ai-fair';
    return 'ai-poor';
  }

  getRecommendationText(): string {
    if (!this.aiRecommendation) return '';
    const score = this.aiRecommendation.matchScore || 0;
    if (score >= 8) return 'Excellent Match';
    if (score >= 6) return 'Good Match';
    if (score >= 4) return 'Fair Match';
    return 'Consider';
  }

  increaseQuantity() {
    this.quantity++;
  }

  decreaseQuantity() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  getRouterLink(): any[] {
    if (this.item?.type === 'bike' || this.item?.type === 'car') {
      return ['/vehicle', this.item.id];
    }
    return ['/gear', this.item?.id];
  }

  /** Returns key-value pairs from item.specs or item.specifications for the spec table */
  getSpecsArray(): { key: string; value: string }[] {
    const specsObj = this.item?.specs || this.item?.specifications;
    if (!specsObj || typeof specsObj !== 'object') return [];
    return Object.entries(specsObj).map(([key, value]) => ({
      key,
      value: String(value ?? '—')
    }));
  }

  isVehicle(): boolean {
    return this.item?.type === 'bike' || this.item?.type === 'car';
  }
}