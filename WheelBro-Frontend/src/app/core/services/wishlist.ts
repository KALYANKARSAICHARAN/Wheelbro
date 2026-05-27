import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {

  private wishlist: any[] = [];

  getWishlist(): any[] {
    return this.wishlist;
  }

  add(vehicle: any) {
    const exists = this.wishlist.filter(v => v.name === vehicle.name)[0];

    if (!exists) {
      this.wishlist.push(vehicle);
    }
  }

  remove(vehicle: any) {
    this.wishlist = this.wishlist.filter(v => v.name !== vehicle.name);
  }

  isInWishlist(vehicle: any): boolean {
    return this.wishlist.some(v => v.name === vehicle.name);
  }
}