import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { Auth } from '../../../core/services/auth';
import type { User } from '../../../core/services/auth';
import { CartService } from '../../../core/services/cart';
import { WishlistService } from '../../../core/services/wishlist';
import { CompareService } from '../../../core/services/compare';

@Component({
  selector: 'app-profile-page',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './profile-page.html',
  styleUrls: ['./profile-page.css']
})
export class ProfilePage implements OnInit {
  currentUser: User | null = null;
  cartCount = 0;
  wishlistCount = 0;
  compareCount = 0;

  constructor(
    private auth: Auth,
    private cartService: CartService,
    private wishlistService: WishlistService,
    private compareService: CompareService,
    private router: Router
  ) {}

  ngOnInit() {
    this.auth.currentUser$.subscribe(user => {
      this.currentUser = user;
    });

    this.cartService.cartCount$.subscribe(count => {
      this.cartCount = count;
    });

    this.compareService.getSelectedVehicles();
    this.compareCount = this.compareService.getSelectedVehicles().length;

    this.wishlistCount = this.wishlistService.getWishlist().length;
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/']);
  }

  goToCart() {
    this.router.navigate(['/cart']);
  }

  goToWishlist() {
    this.router.navigate(['/wishlist']);
  }

  goToCompare() {
    this.router.navigate(['/compare']);
  }
}