import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AiService, AiRecommendation, AiRecommendationRequest } from '../../../core/services';

interface Recommendation {
  id: string;
  name: string;
  type: 'bike' | 'car';
  category: string;
  price: string;
  specs: string;
  image: string;
  matchScore: number;
  reasoning: string;
}

@Component({
  selector: 'app-ai-recommendation',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="ai-modal-overlay" *ngIf="isVisible" (click)="closeModal()">
      <div class="ai-modal" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <h2>🤖 AI Vehicle Recommendations</h2>
          <button class="close-btn" (click)="closeModal()">×</button>
        </div>

        <div class="modal-content">
          <form [formGroup]="recommendationForm" (ngSubmit)="getRecommendations()" *ngIf="!recommendations.length">
            <div class="form-section">
              <h3>What type of vehicle are you looking for?</h3>
              <div class="radio-group">
                <label class="radio-label">
                  <input type="radio" formControlName="vehicleType" value="bike">
                  <span class="radio-checkmark"></span>
                  Motorcycle/Bike
                </label>
                <label class="radio-label">
                  <input type="radio" formControlName="vehicleType" value="car">
                  <span class="radio-checkmark"></span>
                  Car
                </label>
              </div>
            </div>

            <div class="form-section" *ngIf="recommendationForm.get('vehicleType')?.value === 'bike'">
              <h3>Engine Capacity (CC)</h3>
              <div class="radio-group">
                <label class="radio-label" *ngFor="let cc of bikeCCOptions">
                  <input type="radio" formControlName="engineCC" [value]="cc">
                  <span class="radio-checkmark"></span>
                  {{ cc }}cc
                </label>
              </div>
            </div>

            <div class="form-section">
              <h3>Category</h3>
              <div class="radio-group">
                <label class="radio-label" *ngFor="let category of getCategories()">
                  <input type="radio" formControlName="category" [value]="category">
                  <span class="radio-checkmark"></span>
                  {{ category }}
                </label>
              </div>
            </div>

            <div class="form-section">
              <h3>Budget Range (₹ Lakh)</h3>
              <div class="budget-inputs">
                <div class="input-group">
                  <label>Minimum</label>
                  <input type="number" formControlName="minBudget" step="0.1" placeholder="0">
                </div>
                <div class="input-group">
                  <label>Maximum</label>
                  <input type="number" formControlName="maxBudget" step="0.1" placeholder="50">
                </div>
              </div>
            </div>

            <div class="form-section">
              <h3>Additional Preferences (Optional)</h3>
              <textarea formControlName="preferences" placeholder="e.g., fuel efficiency, comfort, performance, electric vehicles, etc." rows="3"></textarea>
            </div>

            <button type="submit" class="ai-submit-btn" [disabled]="recommendationForm.invalid || isLoading">
              <span *ngIf="!isLoading">🚀 Get AI Recommendations</span>
              <span *ngIf="isLoading">🤖 Analyzing...</span>
            </button>
          </form>

          <div class="recommendations" *ngIf="recommendations.length">
            <div class="recommendations-header">
              <h3>🎯 Your Personalized Recommendations</h3>
              <button class="new-search-btn" (click)="resetForm()">New Search</button>
            </div>

            <div class="recommendations-grid">
              <div class="recommendation-card" *ngFor="let rec of recommendations; trackBy: trackById">
                <div class="card-image">
                  <img [src]="rec.image" [alt]="rec.name">
                  <div class="match-score">{{ rec.matchScore }}% Match</div>
                </div>
                <div class="card-content">
                  <h4>{{ rec.name }}</h4>
                  <p class="specs">{{ rec.specs }}</p>
                  <p class="price">₹{{ rec.price }} Lakh</p>
                  <p class="reasoning" [innerHTML]="formatReasoning(rec.reasoning)"></p>
                  <div class="card-actions">
                    <button class="view-btn" (click)="viewVehicle(rec)">View Details</button>
                    <button class="compare-btn" (click)="addToCompare(rec)">Compare</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .ai-modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.8);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      backdrop-filter: blur(5px);
    }

    .ai-modal {
      background: rgba(15, 15, 25, 0.95);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 20px;
      width: 90%;
      max-width: 800px;
      max-height: 90vh;
      overflow-y: auto;
      backdrop-filter: blur(20px);
    }

    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 2rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }

    .modal-header h2 {
      color: #fff;
      margin: 0;
      font-size: 1.5rem;
    }

    .close-btn {
      background: none;
      border: none;
      color: #a0a0a0;
      font-size: 2rem;
      cursor: pointer;
      padding: 0;
      width: 30px;
      height: 30px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .close-btn:hover {
      color: #fff;
    }

    .modal-content {
      padding: 2rem;
    }

    .form-section {
      margin-bottom: 2rem;
    }

    .form-section h3 {
      color: #fff;
      margin-bottom: 1rem;
      font-size: 1.1rem;
    }

    .radio-group {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 1rem;
    }

    .radio-label {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      cursor: pointer;
      color: #a0a0a0;
      padding: 0.5rem;
      border-radius: 8px;
      transition: all 0.3s ease;
    }

    .radio-label:hover {
      background: rgba(255, 255, 255, 0.05);
      color: #fff;
    }

    .radio-label input[type="radio"] {
      display: none;
    }

    .radio-checkmark {
      width: 18px;
      height: 18px;
      border: 2px solid #a0a0a0;
      border-radius: 50%;
      position: relative;
      transition: all 0.3s ease;
    }

    .radio-label input[type="radio"]:checked + .radio-checkmark {
      border-color: #00d2ff;
      background: rgba(0, 210, 255, 0.1);
    }

    .radio-label input[type="radio"]:checked + .radio-checkmark::after {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 8px;
      height: 8px;
      background: #00d2ff;
      border-radius: 50%;
    }

    .budget-inputs {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }

    .input-group {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .input-group label {
      color: #a0a0a0;
      font-size: 0.9rem;
    }

    .input-group input {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 8px;
      padding: 0.75rem;
      color: #fff;
      font-size: 1rem;
    }

    .input-group input:focus {
      outline: none;
      border-color: #00d2ff;
      background: rgba(255, 255, 255, 0.08);
    }

    textarea {
      width: 100%;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 8px;
      padding: 0.75rem;
      color: #fff;
      font-size: 1rem;
      resize: vertical;
      min-height: 80px;
    }

    textarea:focus {
      outline: none;
      border-color: #00d2ff;
      background: rgba(255, 255, 255, 0.08);
    }

    .ai-submit-btn {
      width: 100%;
      background: linear-gradient(135deg, #00d2ff 0%, #ff41f8 100%);
      border: none;
      border-radius: 12px;
      padding: 1rem;
      color: #fff;
      font-size: 1.1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .ai-submit-btn:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 10px 30px rgba(0, 210, 255, 0.3);
    }

    .ai-submit-btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
      transform: none;
    }

    .recommendations-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
    }

    .recommendations-header h3 {
      color: #fff;
      margin: 0;
    }

    .new-search-btn {
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 8px;
      padding: 0.5rem 1rem;
      color: #fff;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .new-search-btn:hover {
      background: rgba(255, 255, 255, 0.2);
    }

    .recommendations-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 1.5rem;
    }

    .recommendation-card {
      background: rgba(20, 20, 30, 0.6);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 12px;
      overflow: hidden;
      transition: all 0.3s ease;
    }

    .recommendation-card:hover {
      transform: translateY(-5px);
      border-color: rgba(0, 210, 255, 0.3);
      box-shadow: 0 10px 30px rgba(0, 210, 255, 0.1);
    }

    .card-image {
      position: relative;
      height: 200px;
      overflow: hidden;
    }

    .card-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .match-score {
      position: absolute;
      top: 10px;
      right: 10px;
      background: linear-gradient(135deg, #00d2ff 0%, #ff41f8 100%);
      color: #fff;
      padding: 0.25rem 0.75rem;
      border-radius: 20px;
      font-size: 0.8rem;
      font-weight: 600;
    }

    .card-content {
      padding: 1.5rem;
    }

    .card-content h4 {
      color: #fff;
      margin: 0 0 0.5rem 0;
      font-size: 1.2rem;
    }

    .specs {
      color: #a0a0a0;
      margin: 0 0 0.5rem 0;
      font-size: 0.9rem;
    }

    .price {
      color: #00d2ff;
      font-weight: 600;
      margin: 0 0 1rem 0;
    }

    .reasoning {
      color: #c0c0c0;
      font-size: 0.9rem;
      line-height: 1.5;
      margin-bottom: 1rem;
      white-space: pre-wrap;
      max-height: 400px;
      overflow-y: auto;
      padding-right: 5px;
    }

    .reasoning::-webkit-scrollbar {
      width: 4px;
    }

    .reasoning::-webkit-scrollbar-thumb {
      background: rgba(0, 210, 255, 0.3);
      border-radius: 2px;
    }

    .card-actions {
      display: flex;
      gap: 0.5rem;
    }

    .view-btn, .compare-btn {
      flex: 1;
      padding: 0.5rem 1rem;
      border: none;
      border-radius: 6px;
      font-size: 0.9rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .view-btn {
      background: rgba(0, 210, 255, 0.1);
      color: #00d2ff;
      border: 1px solid rgba(0, 210, 255, 0.3);
    }

    .view-btn:hover {
      background: rgba(0, 210, 255, 0.2);
    }

    .compare-btn {
      background: rgba(255, 65, 248, 0.1);
      color: #ff41f8;
      border: 1px solid rgba(255, 65, 248, 0.3);
    }

    .compare-btn:hover {
      background: rgba(255, 65, 248, 0.2);
    }

    @media (max-width: 768px) {
      .modal-content {
        padding: 1rem;
      }

      .recommendations-grid {
        grid-template-columns: 1fr;
      }

      .radio-group {
        grid-template-columns: 1fr;
      }

      .budget-inputs {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class AiRecommendationComponent {
  isVisible = false;
  isLoading = false;
  recommendations: AiRecommendation[] = [];

  recommendationForm: FormGroup;

  bikeCCOptions = ['100-150', '150-200', '200-300', '300-400', '400+'];

  constructor(private fb: FormBuilder, private router: Router, private aiService: AiService) {
    this.recommendationForm = this.fb.group({
      vehicleType: ['', Validators.required],
      engineCC: [''],
      category: ['', Validators.required],
      minBudget: [0, [Validators.min(0)]],
      maxBudget: [50, [Validators.min(0)]],
      preferences: ['']
    });
  }

  openModal() {
    this.isVisible = true;
  }

  closeModal() {
    this.isVisible = false;
    this.resetForm();
  }

  getCategories(): string[] {
    const vehicleType = this.recommendationForm.get('vehicleType')?.value;
    if (vehicleType === 'bike') {
      return ['Mountain', 'Racing', 'Cruiser', 'Normal/Commuter'];
    } else if (vehicleType === 'car') {
      return ['SUV', 'Sedan', 'Sports', 'Hatchback', 'Compact'];
    }
    return [];
  }

  getRecommendations() {
    if (this.recommendationForm.valid) {
      this.isLoading = true;
      const request: AiRecommendationRequest = this.recommendationForm.value;

      this.aiService.getRecommendations(request).subscribe({
        next: (recommendations) => {
          this.recommendations = recommendations;
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Error getting recommendations:', error);
          this.isLoading = false;
          // Could show error message to user
        }
      });
    }
  }

  resetForm() {
    this.recommendations = [];
    this.recommendationForm.reset();
  }

  viewVehicle(vehicle: AiRecommendation) {
    this.closeModal();
    this.router.navigate(['/vehicle', vehicle.id]);
  }

  addToCompare(vehicle: AiRecommendation) {
    // TODO: Implement add to compare functionality
    console.log('Add to compare:', vehicle);
  }

  formatReasoning(text: string): string {
    if (!text) return '';
    return text
      .replace(/#### (.*)/g, '<h5>$1</h5>')
      .replace(/### (.*)/g, '<h4>$1</h4>')
      .replace(/## (.*)/g, '<h3>$1</h3>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/^- (.*)/gm, '<li>$1</li>')
      .replace(/\n\n/g, '<br><br>')
      .replace(/\n/g, '<br>');
  }

  trackById(index: number, item: AiRecommendation) {
    return item.id;
  }
}