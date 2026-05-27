import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CompareService {

  selectedVehicles: any[] = [];

  getSelectedVehicles() {
    return this.selectedVehicles;
  }

  toggleCompare(vehicle: any) {
    const index = this.selectedVehicles.findIndex(v => v.id === vehicle.id);

    if (index > -1) {
      this.selectedVehicles.splice(index, 1);
    } else if (this.selectedVehicles.length < 3) {
      this.selectedVehicles.push(vehicle);
    }
  }

  add(vehicle: any) {
    this.toggleCompare(vehicle);
  }

  isInCompare(vehicle: any): boolean {
    return this.selectedVehicles.findIndex(v => v.id === vehicle.id) > -1;
  }

  removeFromCompare(vehicle: any) {
    this.selectedVehicles =
      this.selectedVehicles.filter(v => v.id !== vehicle.id);
  }

  remove(vehicle: any) {
    this.removeFromCompare(vehicle);
  }

  clear() {
    this.selectedVehicles = [];
  }
}