import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CompareService, AiService } from '../../../core/services';

type Vehicle = {
  id: number;
  name: string;
  brand: string;
  price: number;
  image?: string;
  images?: string[];
  category?: string;
  engine?: string;
  mileage?: string;
  fuel?: string;
  transmission?: string;
  year?: number;
  seating?: number;
  rating?: number;
  specs?: any;
  type?: string;
  [key: string]: any;
};

@Component({
  selector: 'app-compare-page',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './compare-page.html',
  styleUrls: ['./compare-page.css']
})
export class ComparePage implements OnInit {
  vehicles: Vehicle[] = [];
  aiRecommendation = '';
  isLoadingAI = false;
  showRecommendation = false;

  specs = [
    { key: 'brand', label: 'Brand' },
    { key: 'price', label: 'Price (₹)', format: 'currency' },
    { key: 'category', label: 'Category' },
    { key: 'rating', label: 'Rating' },
    { key: 'type', label: 'Type' },
    { key: 'Engine', label: 'Engine', nested: 'specs.Engine' },
    { key: 'Power', label: 'Power', nested: 'specs.Power' },
    { key: 'Torque', label: 'Torque', nested: 'specs.Torque' },
    { key: 'Mileage', label: 'Mileage', nested: 'specs.Mileage' },
    { key: 'Top Speed', label: 'Top Speed', nested: 'specs.Top Speed' },
    { key: 'Fuel Type', label: 'Fuel Type', nested: 'specs.Fuel Type' },
    { key: 'Transmission', label: 'Transmission', nested: 'specs.Transmission' },
    { key: 'Length', label: 'Length', nested: 'specs.Length' },
    { key: 'Weight', label: 'Weight', nested: 'specs.Weight' },
    { key: 'Fuel Tank', label: 'Fuel Tank', nested: 'specs.Fuel Tank' },
    { key: 'ABS', label: 'ABS', nested: 'specs.ABS' },
    { key: 'Warranty', label: 'Warranty', nested: 'specs.Warranty' }
  ];

  constructor(
    private compareService: CompareService,
    private aiService: AiService
  ) {}

  ngOnInit() {
    this.loadComparedVehicles();
  }

  loadComparedVehicles() {
    this.vehicles = this.compareService.getSelectedVehicles();
    // Enrich vehicles with baseline specs if missing
    this.enrichWithBaseline();
    if (this.vehicles.length >= 2) {
      this.generateAIRecommendation();
    }
  }

  /** Merge baseline specs into compare vehicles if specs are missing */
  private enrichWithBaseline() {
    // Dynamically import to avoid circular deps
    import('../../../core/constants/mock-data').then(({ BASELINE_VEHICLES }) => {
      this.vehicles = this.vehicles.map(v => {
        if (!v.specs || Object.keys(v.specs).length === 0) {
          const baseline = BASELINE_VEHICLES.find((bv: any) => bv.id === v.id);
          if (baseline) {
            return { ...v, specs: baseline.specs, features: baseline['features'] || v['features'] };
          }
        }
        return v;
      });
    });
  }

  getMinPrice(): number {
    return Math.min(...this.vehicles.map(v => v.price));
  }

  getMaxPrice(): number {
    return Math.max(...this.vehicles.map(v => v.price));
  }

  getBestVehicle(): any {
    if (this.vehicles.length === 0) return null;

    return this.vehicles.reduce((best, current) => {
      const bestScore = this.calculateVehicleScore(best);
      const currentScore = this.calculateVehicleScore(current);
      return currentScore > bestScore ? current : best;
    });
  }

  getBestReason(): string {
    const best = this.getBestVehicle();
    if (!best) return '';

    const reasons = [];
    if (best.price < this.getAveragePrice() * 0.8) {
      reasons.push('Best value for money');
    }
    if (best.rating && best.rating >= 4.5) {
      reasons.push('Highest rated');
    }
    if (best.category === 'Sport' || best.category === 'Premium') {
      reasons.push('Superior performance');
    }

    return reasons.length > 0 ? reasons[0] : 'Recommended choice';
  }

  private calculateVehicleScore(vehicle: any): number {
    let score = 0;

    const avgPrice = this.getAveragePrice();
    if (vehicle.price <= avgPrice * 1.2) score += 30;
    if (vehicle.price <= avgPrice * 0.8) score += 20;

    if (vehicle.rating) {
      score += vehicle.rating * 10;
    }

    if (['Sport', 'Premium', 'SUV'].includes(vehicle.category)) {
      score += 15;
    }

    if (vehicle.features && vehicle.features.length > 3) {
      score += 10;
    }

    return score;
  }

  private getAveragePrice(): number {
    if (this.vehicles.length === 0) return 0;
    return this.vehicles.reduce((sum, v) => sum + v.price, 0) / this.vehicles.length;
  }

  getSpecValue(vehicle: Vehicle, spec: any): string {
    let value: any;

    if (spec.nested) {
      // Handle nested keys like "specs.Top Speed"
      const parts = spec.nested.split('.');
      value = vehicle;
      for (const part of parts) {
        value = value?.[part];
      }
    } else {
      value = vehicle[spec.key];
    }

    if (value === undefined || value === null) return '-';

    switch (spec.format) {
      case 'currency':
        return `₹${value.toLocaleString()}`;
      case 'boolean':
        return value ? 'Yes' : 'No';
      default:
        return String(value);
    }
  }

  isDifferent(spec: any): boolean {
    if (this.vehicles.length < 2) return false;

    const values = this.vehicles.map(v => this.getSpecValue(v, spec));
    return values.some(value => value !== values[0]);
  }

  removeFromCompare(vehicle: Vehicle) {
    this.compareService.remove(vehicle);
    this.loadComparedVehicles();
  }

  clearAll() {
    this.compareService.clear();
    this.loadComparedVehicles();
    this.showRecommendation = false;
  }

  getBestValue(): Vehicle | null {
    if (this.vehicles.length === 0) return null;

    return this.vehicles.reduce((best, current) => {
      const bestValue = (best.rating || 0) / best.price;
      const currentValue = (current.rating || 0) / current.price;
      return currentValue > bestValue ? current : best;
    });
  }

  getCheapest(): Vehicle | null {
    if (this.vehicles.length === 0) return null;
    return this.vehicles.reduce((min, current) => current.price < min.price ? current : min);
  }

  getHighestRated(): Vehicle | null {
    if (this.vehicles.length === 0) return null;
    return this.vehicles.reduce((max, current) => (current.rating || 0) > (max.rating || 0) ? current : max);
  }

  /** Build full spec string for AI prompt */
  private getVehicleSpecsSummary(v: Vehicle): string {
    const specs = v.specs;
    if (!specs) return `${v.brand} ${v.name} (₹${v.price} Lakh, ${v.category})`;
    const lines = Object.entries(specs).map(([k, val]) => `${k}: ${val}`).join(', ');
    return `${v.brand} ${v.name} — Price: ₹${v.price} Lakh, Category: ${v.category}, Rating: ${v.rating}/5, ${lines}`;
  }

  async generateAIRecommendation() {
    if (this.vehicles.length < 2) return;

    this.isLoadingAI = true;
    this.showRecommendation = true;

    try {
      const vehicleSummaries = this.vehicles.map(v => this.getVehicleSpecsSummary(v)).join('\n\n');
      const prompt = `Compare these vehicles with their full specifications and recommend the best option:

${vehicleSummaries}

Provide a comprehensive analysis covering:
1. Engine & Performance comparison
2. Value for money
3. Features and technology
4. Safety (ABS, warranty)
5. Fuel efficiency & running cost
6. Final recommendation with reasoning — pick ONE clear winner

Format using markdown headers and bullet points.`;

      const response = await this.aiService.getRecommendation(prompt);
      this.aiRecommendation = response
        .replace(/#### (.*)/g, '<h5>$1</h5>')
        .replace(/### (.*)/g, '<h4>$1</h4>')
        .replace(/## (.*)/g, '<h3>$1</h3>')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/^- (.*)/gm, '<li>$1</li>')
        .replace(/\n\n/g, '<br><br>')
        .replace(/\n/g, '<br>');
    } catch (error) {
      console.error('AI recommendation failed:', error);
      this.aiRecommendation = '<p>Unable to generate AI recommendation at this time. Please try again later.</p>';
    } finally {
      this.isLoadingAI = false;
    }
  }
}
