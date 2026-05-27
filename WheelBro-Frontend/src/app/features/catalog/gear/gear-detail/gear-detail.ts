import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CartService } from '../../../../core/services/cart';
import { WishlistService } from '../../../../core/services/wishlist';
import { GearService } from '../../../../core/services/gear';
import { Card } from '../../../../shared/components/card/card';
import { BASELINE_GEAR } from '../../../../core/constants/mock-data';

@Component({
  selector: 'app-gear-detail',
  standalone: true,
  imports: [CommonModule, Card, RouterModule],
  templateUrl: './gear-detail.html',
  styleUrls: ['./gear-detail.css']
})
export class GearDetail implements OnInit {
  Math = Math;
  gear: any = null;
  quantity = 1;
  selectedSize = '';
  selectedColor = '';
  similarGearArray: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private cart: CartService,
    private wishlist: WishlistService,
    private gearService: GearService
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));
      this.loadGear(id);
    });
  }

  loadGear(id: number) {
    // First, try baseline for instant rendering
    const baseline = BASELINE_GEAR.find(g => g.id === id);
    if (baseline) {
      this.setGear(baseline);
    }

    this.gearService.getGearById(id).subscribe({
      next: (data) => {
        if (data) {
          if (baseline) {
            const merged = {
              ...baseline,
              ...data,
              specifications: (data.specifications && Object.keys(data.specifications).length > 0) ? data.specifications : baseline.specifications,
              features: (data.features && data.features.length > 0) ? data.features : baseline.features,
              image: data.image || baseline.image
            };
            this.setGear(merged);
          } else {
            this.setGear(data);
          }
        }
      },
      error: (err) => {
        console.warn('Backend unavailable, using baseline gear data.', err);
      }
    });
  }

  private setGear(data: any) {
    this.gear = data;
    this.selectedSize = this.gear.sizes?.[0] || '';
    this.selectedColor = this.gear.colors?.[0]?.name || '';
    this.loadSimilarGear();
  }

  private loadSimilarGear() {
    // Baseline similar
    this.similarGearArray = BASELINE_GEAR
      .filter(item => item.category === this.gear.category && item.id !== this.gear.id)
      .slice(0, 3);

    // Backend similar
    this.gearService.getAllGear().subscribe({
      next: (allGears) => {
        const similar = allGears
          .filter((item: any) => item.category === this.gear.category && item.id !== this.gear.id)
          .slice(0, 3);
        if (similar.length > 0) {
          this.similarGearArray = similar;
        }
      },
      error: () => {}
    });
  }

  selectImage(image: string) {
    // For future image gallery functionality
  }

  selectSize(size: string) {
    this.selectedSize = size;
  }

  selectColor(color: any) {
    this.selectedColor = color.name;
  }

  increaseQuantity() {
    if (this.quantity < this.gear.stockQuantity) {
      this.quantity++;
    }
  }

  decreaseQuantity() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  addToCart() {
    if (!this.gear.inStock) return;

    const cartItem = {
      ...this.gear,
      quantity: this.quantity,
      selectedSize: this.selectedSize,
      selectedColor: this.selectedColor
    };

    this.cart.add(cartItem);
    alert(`${this.gear.name} added to cart!`);
  }

  toggleWishlist() {
    if (this.wishlist.isInWishlist(this.gear)) {
      this.wishlist.remove(this.gear);
    } else {
      this.wishlist.add(this.gear);
    }
  }

  isInWishlist(): boolean {
    return this.wishlist.isInWishlist(this.gear);
  }

  shareGear() {
    if (navigator.share) {
      navigator.share({
        title: `${this.gear.brand} ${this.gear.name}`,
        text: `Check out this ${this.gear.brand} ${this.gear.name} for ₹${this.gear.price.toLocaleString()}`,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  }

  getDiscountPercentage(): number {
    if (!this.gear || !this.gear.originalPrice || this.gear.originalPrice <= this.gear.price) {
      return 0;
    }
    return Math.round(((this.gear.originalPrice - this.gear.price) / this.gear.originalPrice) * 100);
  }

  getTotalPrice(): number {
    return this.gear ? this.gear.price * this.quantity : 0;
  }

  get similarGear() {
    return this.similarGearArray;
  }
}
