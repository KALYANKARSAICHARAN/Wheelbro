import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { WishlistService } from '../../../core/services/wishlist';
import { Card } from '../../../shared/components/card/card';

@Component({
  selector: 'app-wishlist-page',
  standalone: true,
  imports: [CommonModule, Card, RouterModule],
  templateUrl: './wishlist-page.html',
  styleUrls: ['./wishlist-page.css']
})
export class WishlistPage implements OnInit {

  wishlist: any[] = [];

  constructor(private wishlistService: WishlistService) {}

  ngOnInit() {
    this.loadWishlist();
  }

  loadWishlist() {
    this.wishlist = this.wishlistService.getWishlist();
  }

  remove(vehicle: any) {
    this.wishlistService.remove(vehicle);
    this.loadWishlist(); // refresh UI
  }
}