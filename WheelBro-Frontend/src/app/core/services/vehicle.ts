import { Observable, of, map, catchError, throwError } from 'rxjs';
import { Injectable } from '@angular/core';
import { ApiService } from './api';
import { Vehicle } from '../../models/models/vehicle.model';
import { BASELINE_VEHICLES } from '../constants/mock-data';

@Injectable({
  providedIn: 'root'
})
export class VehicleService {

  constructor(private api: ApiService) {}

  getVehicles(type?: string): Observable<Vehicle[]> {
    return this.api.get<Vehicle[]>(`vehicles${type ? '?type=' + type : ''}`).pipe(
      map(backendVehicles => {
        // Merge strategy: Start with static baseline
        const merged = [...BASELINE_VEHICLES];
        
        // Add backend vehicles if they don't already exist in baseline (by name)
        backendVehicles.forEach(bv => {
          const exists = merged.some(mv => mv.name.toLowerCase() === bv.name.toLowerCase());
          if (!exists) {
            merged.push(bv);
          }
        });
        
        return type ? merged.filter(v => v.type === type.toLowerCase()) : merged;
      }),
      catchError(err => {
        console.warn('Backend vehicles unreachable, serving baseline only.', err);
        return of(type ? BASELINE_VEHICLES.filter(v => v.type === type.toLowerCase()) : BASELINE_VEHICLES);
      })
    );
  }

  getVehicleById(id: number): Observable<Vehicle> {
    return this.api.get<Vehicle>(`vehicles/${id}`).pipe(
      catchError(err => {
        const mock = BASELINE_VEHICLES.find(v => v.id === id);
        if (mock) {
          console.log('Serving mock vehicle detail for ID:', id);
          return of(mock);
        }
        return throwError(() => err);
      })
    );
  }

  createVehicle(vehicle: any) {
    return this.api.post('vehicles', vehicle);
  }

  updateVehicle(id: number, vehicle: any) {
    return this.api.put(`vehicles/${id}`, vehicle);
  }

  deleteVehicle(id: number) {
    return this.api.delete(`vehicles/${id}`);
  }
}