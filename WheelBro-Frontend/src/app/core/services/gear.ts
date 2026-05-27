import { Observable, of, map, catchError, throwError } from 'rxjs';
import { Injectable } from '@angular/core';
import { ApiService } from './api';
import { BASELINE_GEAR } from '../constants/mock-data';

export interface GearItem {
  id: number;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  category: string;
  type: string;
  rating: number;
  compatibility?: string;
  images?: string[];
  image?: string;
  features: string[];
  description?: string;
  specifications?: any;
  sizes?: string[];
  colors?: any[];
  inStock: boolean;
  stockQuantity?: number;
  discount?: number;
  dateAdded?: string;
  warranty?: string;
}

@Injectable({
  providedIn: 'root',
})
export class GearService {
  constructor(private api: ApiService) {}

  getAllGear(): Observable<GearItem[]> {
    return this.api.get<GearItem[]>('gear').pipe(
      map(backendGear => {
        const merged = [...BASELINE_GEAR];
        backendGear.forEach(bg => {
          const exists = merged.some(mg => mg.name.toLowerCase() === bg.name.toLowerCase());
          if (!exists) {
            merged.push(bg);
          }
        });
        return merged;
      }),
      catchError(err => {
        console.warn('Backend gear unreachable, serving baseline only.', err);
        return of(BASELINE_GEAR);
      })
    );
  }

  getGearById(id: number): Observable<GearItem> {
    return this.api.get<GearItem>(`gear/${id}`).pipe(
      catchError(err => {
        const mock = BASELINE_GEAR.find(g => g.id === id);
        if (mock) {
          console.log('Serving mock gear detail for ID:', id);
          return of(mock);
        }
        return throwError(() => err);
      })
    );
  }

  createGear(gear: any): Observable<any> {
    return this.api.post('gear', gear);
  }

  updateGear(id: number, gear: any): Observable<any> {
    return this.api.put(`gear/${id}`, gear);
  }

  deleteGear(id: number): Observable<any> {
    return this.api.delete(`gear/${id}`);
  }
}
