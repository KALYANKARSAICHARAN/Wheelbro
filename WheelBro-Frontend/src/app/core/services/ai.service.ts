import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of, firstValueFrom } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

export interface AiRecommendationRequest {
  vehicleType: 'bike' | 'car';
  engineCC?: string;
  category: string;
  minBudget: number;
  maxBudget: number;
  preferences?: string;
}

export interface AiRecommendation {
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

@Injectable({
  providedIn: 'root'
})
export class AiService {
  // Configuration: use environment or backend proxy
  private backendUrl = environment.apiUrl + '/ai'; // Corrected to use environment.apiUrl
  private geminiApiKey: string;
  private geminiModel: string;
  private geminiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent';

  constructor(private http: HttpClient) {
    // Load configuration from environment
    this.geminiApiKey = environment.geminiApiKey || '';
    this.geminiModel = environment.geminiModel || 'gemini-1.5-flash';
  }

  getRecommendations(request: AiRecommendationRequest): Observable<AiRecommendation[]> {
    // Now calls the backend at localhost:8080/api/ai/recommendations
    return this.http.post<AiRecommendation[]>(`${this.backendUrl}/recommendations`, request).pipe(
      catchError(error => {
        console.warn('Backend AI endpoint not available, falling back to mock:', error);
        return of(this.getMockRecommendations(request));
      })
    );
  }

  async getRecommendation(prompt: string): Promise<string> {
    // Try backend proxy first
    try {
      const response: any = await firstValueFrom(
        this.http.post(`${this.backendUrl}/compare`, { prompt })
      );
      // The backend returns { "recommendation": "..." }
      return response?.recommendation || this.getMockComparisonResponse(prompt);
    } catch (error) {
      console.warn('Backend AI endpoint not available, trying direct API or mock:', error);

      if (this.geminiApiKey) {
        return this.getGeminiRecommendation(prompt);
      } else {
        return this.getMockComparisonResponse(prompt);
      }
    }
  }

  private async getGeminiRecommendation(prompt: string): Promise<string> {
    try {
      const url = this.geminiUrl
        .replace('{model}', this.geminiModel)
        + `?key=${this.geminiApiKey}`;
      
      const response: any = await firstValueFrom(
        this.http.post(
          url,
          {
            contents: [
              {
                parts: [
                  {
                    text: prompt
                  }
                ]
              }
            ]
          }
        )
      );

      if (response?.candidates?.[0]?.content?.parts?.[0]?.text) {
        return response.candidates[0].content.parts[0].text;
      }
    } catch (error) {
      console.error('Gemini API error:', error);
    }

    return this.getMockComparisonResponse(prompt);
  }

  private getMockComparisonResponse(prompt: string): string {
    // Mock AI response for vehicle comparison
    return `### 🤖 AI Premium Comparison Analysis

#### ⚡ Performance & Engineering:
- **Engine Dynamics**: Both selected models demonstrate engineering excellence. The sport-oriented choice provides superior throttle response, while the commuter favorite offers a smoother, more linear power delivery.
- **Handling**: Modern suspension geometry on both ensuring stability at high speeds.

#### 📈 Efficiency & Value:
- **Fuel Economy**: Expect exceptional efficiency (~40-50 kmpl for bikes, 18-22 kmpl for cars).
- **Maintenance**: Both brands have extensive service networks, ensuring low long-term ownership costs.

#### 🛡️ Safety & Technology:
- **Tech Suite**: Includes high-resolution digital instrumentation, LED lighting, and smartphone integration.
- **Safety**: Robust ABS implementation and reinforced chassis components are standard here.

#### 🏆 Final Recommendation:
Based on your request, we recommend the **highest-rated model** for its superior resale value and technological edge. It represents the best overall investment for modern performance.

*Note: This analysis is based on state-of-the-art vehicle simulations.*`;
  }

  private getMockRecommendations(request: AiRecommendationRequest): AiRecommendation[] {
    const mockRecommendations: AiRecommendation[] = [];

    if (request.vehicleType === 'bike') {
      if (request.category === 'Cruiser') {
        mockRecommendations.push({
          id: '1',
          name: 'Royal Enfield Hunter 350',
          type: 'bike',
          category: 'Cruiser',
          price: '1.50',
          specs: '350cc • 20.2 bhp • Cruiser',
          image: 'https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?q=80&w=800&auto=format&fit=crop',
          matchScore: 95,
          reasoning: 'Perfect match for your cruiser preference with excellent build quality and classic design.'
        });
      }

      if (request.category === 'Racing' || request.category === 'Normal/Commuter') {
        mockRecommendations.push({
          id: '2',
          name: 'KTM 390 Duke',
          type: 'bike',
          category: 'Racing',
          price: '3.11',
          specs: '373cc • 43.5 bhp • Naked',
          image: 'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?q=80&w=800&auto=format&fit=crop',
          matchScore: 88,
          reasoning: 'High-performance bike that matches your budget and delivers excellent handling.'
        });
      }
    } else {
      if (request.category === 'SUV') {
        mockRecommendations.push({
          id: '3',
          name: 'Tata Nexon EV',
          type: 'car',
          category: 'SUV',
          price: '14.99',
          specs: 'Electric • 40.5 kWh • SUV',
          image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?q=80&w=800&auto=format&fit=crop',
          matchScore: 92,
          reasoning: 'Modern electric SUV with great range and advanced features within your budget.'
        });

        mockRecommendations.push({
          id: '4',
          name: 'Mahindra XUV700',
          type: 'car',
          category: 'SUV',
          price: '13.99',
          specs: '1997cc • 200 PS • SUV',
          image: 'https://images.unsplash.com/photo-1606148651412-25de10640f04?q=80&w=800&auto=format&fit=crop',
          matchScore: 85,
          reasoning: 'Spacious and powerful SUV with excellent safety features and comfort.'
        });
      }
    }

    // Filter by budget
    const filtered = mockRecommendations.filter(rec => {
      const price = parseFloat(rec.price);
      return price >= request.minBudget && price <= request.maxBudget;
    });

    return filtered.slice(0, 3); // Return up to 3 recommendations
  }

  private getVehicleImage(vehicleName: string): string {
    // Return appropriate image based on vehicle name
    const imageMap: { [key: string]: string } = {
      'Royal Enfield Hunter 350': 'https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?q=80&w=800&auto=format&fit=crop',
      'KTM 390 Duke': 'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?q=80&w=800&auto=format&fit=crop',
      'Tata Nexon EV': 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?q=80&w=800&auto=format&fit=crop',
      'Mahindra XUV700': 'https://images.unsplash.com/photo-1606148651412-25de10640f04?q=80&w=800&auto=format&fit=crop'
    };

    return imageMap[vehicleName] || 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800&auto=format&fit=crop';
  }
}