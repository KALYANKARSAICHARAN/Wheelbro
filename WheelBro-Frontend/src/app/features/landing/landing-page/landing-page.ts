import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AiRecommendationComponent } from '../ai-recommendation/ai-recommendation.component';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [CommonModule, RouterModule, AiRecommendationComponent],
  templateUrl: './landing-page.html',
  styleUrls: ['./landing-page.css'],
})
export class LandingPage {
  @ViewChild('aiRecommendation') aiRecommendationComponent!: AiRecommendationComponent;

  constructor(private router: Router) {}

  brands = [
    { name: 'Yamaha', icon: '🏍️' },
    { name: 'Honda', icon: '🏍️' },
    { name: 'KTM', icon: '🏍️' },
    { name: 'Royal Enfield', icon: '👑' },
    { name: 'Tata', icon: '🚗' },
    { name: 'Mahindra', icon: '🚗' },
    { name: 'Bajaj', icon: '⚡' },
    { name: 'TVS', icon: '🏍️' },
    { name: 'Hyundai', icon: '🚗' },
    { name: 'Maruti', icon: '🚗' },
    { name: 'Hero', icon: '🏍️' },
    { name: 'Suzuki', icon: '🏍️' },
  ];

  trendingVehicles = [
    {
      id: 1,
      name: 'Royal Enfield Hunter 350',
      brand: 'Royal Enfield',
      price: '1.50',
      category: 'Bike',
      specs: '350cc • 20.2 bhp',
      image: 'https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: 2,
      name: 'Tata Nexon EV',
      brand: 'Tata',
      price: '14.99',
      category: 'Car',
      specs: 'Electric • 40.5 kWh',
      image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: 3,
      name: 'KTM 390 Duke',
      brand: 'KTM',
      price: '3.11',
      category: 'Bike',
      specs: '373cc • 43.5 bhp',
      image: 'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: 4,
      name: 'Mahindra XUV700',
      brand: 'Mahindra',
      price: '13.99',
      category: 'Car',
      specs: '1997cc • 200 PS',
      image: 'https://images.unsplash.com/photo-1606148651412-25de10640f04?q=80&w=800&auto=format&fit=crop'
    }
  ];

  onSearch(query: string) {
    if (query.trim()) {
      this.router.navigate(['/vehicles'], { queryParams: { search: query } });
    }
  }

  navigateTo(type: string) {
    this.router.navigate(['/vehicles'], { queryParams: { type } });
  }

  navigateToBrand(brand: string) {
    this.router.navigate(['/vehicles'], { queryParams: { brand } });
  }

  openAiRecommendation() {
    if (this.aiRecommendationComponent) {
      this.aiRecommendationComponent.openModal();
    }
  }
}