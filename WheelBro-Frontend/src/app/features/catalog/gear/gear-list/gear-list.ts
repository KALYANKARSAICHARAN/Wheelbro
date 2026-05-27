import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Card } from '../../../../shared/components/card/card';
import { GearService } from '../../../../core/services/gear';
import { BASELINE_GEAR } from '../../../../core/constants/mock-data';

@Component({
  selector: 'app-gear-list',
  standalone: true,
  imports: [CommonModule, FormsModule, Card],
  templateUrl: './gear-list.html',
  styleUrls: ['./gear-list.css']
})
export class GearList implements OnInit {
  gears: any[] = [];
  filteredGears: any[] = [];

  // Filter properties
  searchTerm = '';
  selectedCategory = 'All';
  selectedBrand = 'All';
  selectedType = 'All';
  minPrice = 0;
  maxPrice = 200000;
  selectedRating = 'All';
  selectedCompatibility = 'All';
  selectedStockStatus = 'all';
  sortBy = 'name';

  // Filter options
  categories = ['All', 'Helmet', 'Jacket', 'Boots', 'Gloves', 'Suit'];
  brands = ['All', 'AGV', 'Shoei', 'Alpinestars', 'Dainese', 'BMW', 'Shark', 'Krios', 'RST', 'Airoh', 'Held'];
  types = ['All', 'Full Face', 'Modular', 'Open Face', 'Racing', 'Adventure', 'Enduro', 'Sport'];
  ratings = ['All', '4.5', '4.0', '3.5', '3.0'];
  compatibilityOptions = ['All', 'Universal', 'BMW GS Models', 'Honda CBR', 'Yamaha R15', 'KTM Duke'];

  constructor(private router: Router, private gearService: GearService) {}

  ngOnInit() {
    this.gears = [...BASELINE_GEAR];
    this.filteredGears = [...this.gears];

    this.gearService.getAllGear().subscribe({
      next: (gears) => {
        if (gears && gears.length > 0) {
          this.gears = gears;
        }
        this.applyFilters();
      },
      error: (err) => {
        console.warn('Using baseline gear data due to fetch error', err);
        this.applyFilters();
      }
    });
  }



  applyFilters() {
    this.filteredGears = this.gears.filter(gear => {
      // Search filter
      const matchesSearch = !this.searchTerm ||
        gear.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        gear.brand.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        gear.category.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        (gear.features && gear.features.some((feature: string) => feature.toLowerCase().includes(this.searchTerm.toLowerCase())));

      // Category filter
      const matchesCategory = this.selectedCategory === 'All' || gear.category === this.selectedCategory;

      // Brand filter
      const matchesBrand = this.selectedBrand === 'All' || gear.brand === this.selectedBrand;

      // Type filter
      const matchesType = this.selectedType === 'All' || gear.type === this.selectedType;

      // Price filter
      const matchesPrice = gear.price >= this.minPrice && gear.price <= this.maxPrice;

      // Rating filter
      const matchesRating = this.selectedRating === 'All' || (gear.rating && gear.rating >= parseFloat(this.selectedRating));

      // Compatibility filter
      const matchesCompatibility = this.selectedCompatibility === 'All' || 
        (gear.compatibility && gear.compatibility.toLowerCase().includes(this.selectedCompatibility.toLowerCase()));

      // Stock status filter
      const matchesStock = this.selectedStockStatus === 'all' ||
        (this.selectedStockStatus === 'in-stock' && gear.inStock) ||
        (this.selectedStockStatus === 'out-of-stock' && !gear.inStock);

      return matchesSearch && matchesCategory && matchesBrand && matchesType &&
             matchesPrice && matchesRating && matchesCompatibility && matchesStock;
    });

    this.applySorting();
  }

  applySorting() {
    this.filteredGears.sort((a, b) => {
      switch (this.sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'newest':
          return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime();
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });
  }

  clearAllFilters() {
    this.searchTerm = '';
    this.selectedCategory = 'All';
    this.selectedBrand = 'All';
    this.selectedType = 'All';
    this.minPrice = 0;
    this.maxPrice = 200000;
    this.selectedRating = 'All';
    this.selectedCompatibility = 'All';
    this.selectedStockStatus = 'all';
    this.sortBy = 'name';
    this.applyFilters();
  }

  getGearImage(gear: any): string {
    return gear.image || 'https://via.placeholder.com/300x200?text=No+Image';
  }
}