import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Card } from '../../../../shared/components';
import { CompareService } from '../../../../core/services';
import { AiService } from '../../../../core/services/ai.service';
import { VehicleService } from '../../../../core/services/vehicle';
import { Vehicle } from '../../../../models/models/vehicle.model';
import { BASELINE_VEHICLES } from '../../../../core/constants/mock-data';

@Component({
  selector: 'app-vehicle-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, Card],
  templateUrl: './vehicle-list.html',
  styleUrls: ['./vehicle-list.css']
})
export class VehicleList implements OnInit {
  selectedType = 'All';
  selectedBrand = 'All';
  selectedCategory = 'All';
  selectedEngine = 'All';
  selectedMileage = 'All';
  selectedFuel = 'All';
  selectedTransmission = 'All';
  selectedSeating = 'All';
  selectedYear = 'All';
  minPrice = 0;
  maxPrice = 500;
  searchText = '';
  sortOption = '';
  selectedVehicles: any[] = [];

  // AI Recommendation properties
  aiRecommendations: { [vehicleId: number]: any } = {};
  isLoadingAI = false;

  vehicles: Vehicle[] = [];
  filteredVehicles: Vehicle[] = [];

  constructor(
    private compareService: CompareService, 
    private aiService: AiService,
    private vehicleService: VehicleService
  ) {
    this.selectedVehicles = this.compareService.getSelectedVehicles();
  }

  ngOnInit() {
    // Defensive initialization for instant rendering
    this.vehicles = [...BASELINE_VEHICLES];
    this.filteredVehicles = [...this.vehicles];
    this.applyFilters();
    this.loadAIRecommendations();

    this.vehicleService.getVehicles().subscribe({
      next: (data) => {
        if (data && data.length > 0) {
          this.vehicles = data;
          this.applyFilters();
          this.loadAIRecommendations();
        }
      },
      error: (err) => {
        console.warn('Backend unavailable, rendering static baseline.', err);
      }
    });
  }

  get compareCount(): number {
    return this.selectedVehicles.length;
  }

  get brandOptions() {
    if (this.selectedType === 'bike') {
      return ['All', 'Yamaha', 'KTM', 'Honda', 'Royal Enfield', 'Bajaj', 'TVS'];
    }
    if (this.selectedType === 'car') {
      return ['All', 'Hyundai', 'Tata', 'Mahindra', 'MG', 'Toyota', 'Honda', 'Ford'];
    }
    return ['All', 'Yamaha', 'KTM', 'Honda', 'Royal Enfield', 'Hyundai', 'Tata', 'Mahindra', 'MG'];
  }

  get categoryOptions() {
    if (this.selectedType === 'bike') {
      return ['All', 'Sport', 'Cruiser', 'Touring', 'Commuter', 'Offroad'];
    }
    if (this.selectedType === 'car') {
      return ['All', 'SUV', 'Sedan', 'Hatchback', 'Offroad', 'Luxury'];
    }
    return ['All', 'Sport', 'Cruiser', 'SUV', 'Sedan', 'Hatchback'];
  }

  get engineOptions() {
    return ['All', '100cc', '125cc', '150cc', '200cc', '250cc', '300cc', '350cc', '400cc+'];
  }

  get mileageOptions() {
    return ['All', '20+ kmpl', '25+ kmpl', '30+ kmpl', '35+ kmpl', '40+ kmpl'];
  }

  get fuelOptions() {
    return ['All', 'Petrol', 'Diesel', 'Electric', 'CNG'];
  }

  get transmissionOptions() {
    return ['All', 'Manual', 'Automatic', 'CVT'];
  }

  get seatingOptions() {
    return ['All', '2', '4', '5', '7', '8+'];
  }

  get yearOptions() {
    const currentYear = new Date().getFullYear();
    const years = ['All'];
    for (let year = currentYear; year >= currentYear - 10; year--) {
      years.push(year.toString());
    }
    return years;
  }

  applyFilters() {
    this.filteredVehicles = this.vehicles.filter(vehicle => {
      const matchesType = this.selectedType === 'All' || vehicle.type === this.selectedType.toLowerCase();
      if (!matchesType) {
        return false;
      }

      const matchesBrand = this.selectedBrand === 'All' || vehicle.brand === this.selectedBrand;
      const matchesCategory = this.selectedCategory === 'All' || vehicle.category === this.selectedCategory;
      const matchesPrice = vehicle.price >= this.minPrice && vehicle.price <= this.maxPrice;
      const matchesSearch = !this.searchText ||
        vehicle.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
        vehicle.brand.toLowerCase().includes(this.searchText.toLowerCase()) ||
        vehicle.category.toLowerCase().includes(this.searchText.toLowerCase());

      if (!matchesBrand || !matchesCategory || !matchesPrice || !matchesSearch) {
        return false;
      }

      if (this.selectedType === 'bike') {
        if (this.selectedEngine !== 'All' && !(vehicle.engine?.includes(this.selectedEngine.replace('cc', '')))) {
          return false;
        }
        if (this.selectedMileage !== 'All') {
          const target = Number(this.selectedMileage.replace('+ kmpl', ''));
          const actual = Number(vehicle.mileage?.replace(' kmpl', '') ?? '0');
          if (actual < target) {
            return false;
          }
        }
        if (this.selectedYear !== 'All' && vehicle.year && vehicle.year.toString() !== this.selectedYear) {
          return false;
        }
      }

      if (this.selectedType === 'car') {
        if (this.selectedFuel !== 'All' && vehicle.fuel !== this.selectedFuel) {
          return false;
        }
        if (this.selectedTransmission !== 'All' && vehicle.transmission !== this.selectedTransmission) {
          return false;
        }
        if (this.selectedSeating !== 'All' && String(vehicle.seating ?? '') !== this.selectedSeating) {
          return false;
        }
        if (this.selectedYear !== 'All' && vehicle.year && vehicle.year.toString() !== this.selectedYear) {
          return false;
        }
      }

      return true;
    });

    this.applySorting();
  }

  applySorting() {
    if (this.sortOption === 'low-high') {
      this.filteredVehicles.sort((a, b) => a.price - b.price);
    } else if (this.sortOption === 'high-low') {
      this.filteredVehicles.sort((a, b) => b.price - a.price);
    }
  }

  clearAllFilters() {
    this.selectedType = 'All';
    this.searchText = '';
    this.minPrice = 0;
    this.maxPrice = 500;
    this.selectedBrand = 'All';
    this.selectedCategory = 'All';
    this.selectedEngine = 'All';
    this.selectedMileage = 'All';
    this.selectedFuel = 'All';
    this.selectedTransmission = 'All';
    this.selectedSeating = 'All';
    this.selectedYear = 'All';
    this.sortOption = '';
    this.applyFilters();
  }

  toggleCompare(vehicle: any) {
    this.compareService.toggleCompare(vehicle);
    this.selectedVehicles = this.compareService.getSelectedVehicles();
  }

  isSelected(vehicle: any) {
    return this.selectedVehicles.some(v => v.id === vehicle.id);
  }

  // AI Recommendation Methods
  async loadAIRecommendations() {
    if (this.isLoadingAI) return;

    this.isLoadingAI = true;
    try {
      // Get AI recommendations for visible vehicles
      const recommendations = await this.getAIRecommendationsForVehicles();
      this.aiRecommendations = recommendations;
    } catch (error) {
      console.error('Failed to load AI recommendations:', error);
    } finally {
      this.isLoadingAI = false;
    }
  }

  private async getAIRecommendationsForVehicles(): Promise<{ [vehicleId: number]: any }> {
    const recommendations: { [vehicleId: number]: any } = {};

    // Simulate AI analysis for each vehicle
    // In a real app, this would call the AI service with user preferences
    for (const vehicle of this.filteredVehicles.slice(0, 6)) { // Limit to first 6 for performance
      recommendations[vehicle.id] = this.generateMockAIRecommendation(vehicle);
    }

    return recommendations;
  }

  private generateMockAIRecommendation(vehicle: any): any {
    // Simulate AI analysis based on vehicle specs
    const baseScore = Math.floor(Math.random() * 4) + 6; // 6-9 score
    const priceFactor = vehicle.price < 500000 ? 1 : vehicle.price < 1000000 ? 0.8 : 0.6;
    const mileageFactor = vehicle.mileage ? parseInt(vehicle.mileage) > 25 ? 1.2 : 0.8 : 1;
    const finalScore = Math.min(10, Math.max(1, Math.floor(baseScore * priceFactor * mileageFactor)));

    let reasoning = '';
    if (finalScore >= 8) {
      reasoning = `Excellent choice for ${vehicle.category.toLowerCase()} enthusiasts. Great balance of performance and value.`;
    } else if (finalScore >= 6) {
      reasoning = `Good option with solid specs. Consider your specific needs before purchase.`;
    } else {
      reasoning = `Basic option. May not meet advanced requirements.`;
    }

    return {
      matchScore: finalScore,
      reasoning: reasoning,
      recommended: finalScore >= 7
    };
  }

  getVehicleAIRecommendation(vehicleId: number): any {
    return this.aiRecommendations[vehicleId];
  }
}