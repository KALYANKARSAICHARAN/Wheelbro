import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { WishlistService } from '../../../../core/services/wishlist';
import { CompareService } from '../../../../core/services/compare';
import { VehicleService } from '../../../../core/services/vehicle';
import { Card } from '../../../../shared/components/card/card';
import { BASELINE_VEHICLES } from '../../../../core/constants/mock-data';

@Component({
  selector: 'app-vehicle-detail',
  standalone: true,
  imports: [CommonModule, Card, RouterModule],
  templateUrl: './vehicle-detail.html',
  styleUrls: ['./vehicle-detail.css']
})
export class VehicleDetail implements OnInit {
  vehicle: any;
  selectedImage = '';
  selectedColor: any;
  isInCompare = false;
  similarVehicles: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    public wishlist: WishlistService,
    private compare: CompareService,
    private vehicleService: VehicleService
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));
      this.loadVehicle(id);
    });
  }

  loadVehicle(id: number) {
    // First, try to find in baseline for instant render
    const baseline = BASELINE_VEHICLES.find(v => v.id === id);
    if (baseline) {
      this.setVehicle(baseline);
    }

    // Then try backend (will update if it has more data)
    this.vehicleService.getVehicleById(id).subscribe({
      next: (data) => {
        if (data) {
          // Merge: prefer backend data but fill in gaps from baseline
          if (baseline) {
            const merged = {
              ...baseline,
              ...data,
              specs: (data.specs && Object.keys(data.specs).length > 0) ? data.specs : baseline.specs,
              features: (data.features && data.features.length > 0) ? data.features : baseline.features,
              gallery: (data.gallery && data.gallery.length > 0) ? data.gallery : baseline.gallery,
              image: data.image || baseline.image
            };
            this.setVehicle(merged);
          } else {
            this.setVehicle(data);
          }
        }
      },
      error: (err) => {
        console.warn('Backend unavailable, using baseline data for vehicle detail.', err);
        if (!this.vehicle) {
          this.router.navigate(['/vehicles']);
        }
      }
    });
  }

  private setVehicle(data: any) {
    this.vehicle = data;
    this.selectedImage = this.vehicle.image || (this.vehicle.gallery && this.vehicle.gallery[0]) || '';
    this.selectedColor = this.vehicle.colors ? this.vehicle.colors[0] : null;
    this.checkCompareStatus();
    this.loadSimilarVehicles();
  }

  loadSimilarVehicles() {
    // Use baseline data for immediate similar vehicles
    const baselineSimilar = BASELINE_VEHICLES
      .filter(v => v.type === this.vehicle.type && v.id !== this.vehicle.id)
      .slice(0, 4);
    this.similarVehicles = baselineSimilar;

    // Also try backend
    this.vehicleService.getVehicles(this.vehicle.type).subscribe({
      next: (data) => {
        if (data && data.length > 0) {
          this.similarVehicles = (data as any[])
            .filter(v => v.id !== this.vehicle.id)
            .slice(0, 4);
        }
      },
      error: () => {
        // Keep baseline similar vehicles
      }
    });
  }

  get specKeys() {
    return this.vehicle?.specs ? Object.keys(this.vehicle.specs) : [];
  }

  selectImage(image: string) {
    this.selectedImage = image;
  }

  selectColor(color: any) {
    this.selectedColor = color;
  }

  toggleWishlist() {
    if (!this.vehicle) return;
    if (this.wishlist.isInWishlist(this.vehicle)) {
      this.wishlist.remove(this.vehicle);
    } else {
      this.wishlist.add(this.vehicle);
    }
  }

  addToCompare() {
    if (!this.vehicle) return;
    if (this.isInCompare) {
      this.compare.remove(this.vehicle);
    } else {
      this.compare.add(this.vehicle);
    }
    this.checkCompareStatus();
  }

  private checkCompareStatus() {
    this.isInCompare = this.vehicle ? this.compare.isInCompare(this.vehicle) : false;
  }

  contactDealer() {
    if (!this.vehicle) return;
    const mailto = `mailto:sales@wheelbro.com?subject=Interested%20in%20${encodeURIComponent(this.vehicle.brand + ' ' + this.vehicle.name)}&body=Hi%20WheelBro%20team,%0D%0A%0D%0AI%20am%20interested%20in%20the%20${encodeURIComponent(this.vehicle.brand + ' ' + this.vehicle.name)}.%20Please%20share%20the%20dealer%20details%20and%20available%20finance%20options.%0D%0A%0D%0AThank%20you.`;
    window.location.href = mailto;
  }

  callDealer() {
    const phoneNumber = '+91-1800-123-4567';
    window.location.href = `tel:${phoneNumber}`;
  }

  scheduleTestDrive() {
    if (!this.vehicle) return;
    const mailto = `mailto:testdrive@wheelbro.com?subject=Book%20Test%20Drive%20-%20${encodeURIComponent(this.vehicle.brand + ' ' + this.vehicle.name)}&body=Hi%20WheelBro%20team,%0D%0A%0D%0AI%20would%20like%20to%20book%20a%20test%20drive%20for%20the%20${encodeURIComponent(this.vehicle.brand + ' ' + this.vehicle.name)}.%0D%0A%0D%0APlease%20contact%20me%20to%20schedule%20a%20convenient%20time.%0D%0A%0D%0AThank%20you.`;
    window.location.href = mailto;
  }

  shareVehicle() {
    if (navigator.share) {
      navigator.share({
        title: `${this.vehicle.brand} ${this.vehicle.name}`,
        text: `Check out this ${this.vehicle.brand} ${this.vehicle.name} for ₹${this.vehicle.price.toLocaleString()}`,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  }
}
