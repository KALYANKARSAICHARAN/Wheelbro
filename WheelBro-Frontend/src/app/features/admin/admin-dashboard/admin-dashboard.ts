import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../../core/services/api';
import { Auth } from '../../../core/services/auth';
import { VehicleService } from '../../../core/services/vehicle';
import { GearService } from '../../../core/services/gear';

interface User {
  id: number;
  username: string;
  email: string;
  role: string;
}

interface AdminStats {
  totalUsers: number;
  adminCount: number;
  userCount: number;
  totalVehicles?: number;
  totalGear?: number;
}

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-dashboard.html',
  styleUrls: ['./admin-dashboard.css']
})
export class AdminDashboardComponent implements OnInit {
  activeTab: 'stats' | 'users' | 'vehicles' | 'gear' = 'stats';
  stats: AdminStats | null = null;
  users: User[] = [];
  filteredUsers: User[] = [];
  vehicles: any[] = [];
  gearItems: any[] = [];
  recentActivity: any[] = [];
  searchQuery = '';
  currentUser: any;

  // Editing state
  isEditingVehicle = false;
  editingVehicle: any = {};
  isEditingGear = false;
  editingGear: any = {};
  isEditingUser = false;
  editingUser: any = {};

  constructor(
    private api: ApiService,
    private auth: Auth,
    private router: Router,
    private vehicleService: VehicleService,
    private gearService: GearService
  ) {
    this.currentUser = this.auth.currentUser;
  }

  ngOnInit() {
    this.loadStats();
    this.loadUsers();
    this.loadVehicles();
    this.loadGear();
  }

  // ── Stats ──
  loadStats() {
    this.api.get('admin/stats').subscribe({
      next: (data) => this.stats = data as AdminStats,
      error: () => {
        // build stats locally from loaded data
        this.stats = {
          totalUsers: this.users.length,
          adminCount: this.users.filter(u => u.role === 'ADMIN').length,
          userCount: this.users.filter(u => u.role === 'USER').length,
          totalVehicles: this.vehicles.length,
          totalGear: this.gearItems.length
        };
      }
    });
  }

  resetDatabase() {
    if (confirm('⚠️ This will delete all custom data and restore the original seed state. Proceed?')) {
      this.api.post('init/bootstrap?truncate=true', {}).subscribe({
        next: () => {
          this.addActivity('System', 'Database restored to seed state');
          alert('✅ Database restored!');
          this.loadVehicles();
          this.loadGear();
          this.loadUsers();
          this.loadStats();
        },
        error: () => alert('❌ Failed to reset (backend may be offline).')
      });
    }
  }

  addActivity(type: string, action: string) {
    this.recentActivity.unshift({ type, action, time: new Date() });
    this.recentActivity = this.recentActivity.slice(0, 10);
  }

  // ── Users ──
  loadUsers() {
    this.api.get('admin/users').subscribe({
      next: (data) => { this.users = data as User[]; this.filterUsers(); },
      error: () => { this.users = []; this.filteredUsers = []; }
    });
  }

  filterUsers() {
    this.filteredUsers = this.users.filter(u =>
      u.username.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(this.searchQuery.toLowerCase())
    );
  }

  onSearchChange() { this.filterUsers(); }

  updateUserRole(user: User) {
    this.api.post(`admin/users/${user.id}/role`, { role: user.role }).subscribe({
      next: () => this.addActivity('User', `Role changed → ${user.username}: ${user.role}`),
      error: () => alert('❌ Failed to update role.')
    });
  }

  deleteUser(userId: number) {
    if (confirm('Delete this user account?')) {
      this.api.delete(`admin/users/${userId}`).subscribe({
        next: () => { this.addActivity('User', `Deleted user ID: ${userId}`); this.loadUsers(); },
        error: () => alert('❌ Failed to delete user.')
      });
    }
  }

  prepareNewUser() {
    this.editingUser = { role: 'USER', password: '' };
    this.isEditingUser = true;
  }

  saveUser() {
    this.api.post('admin/users', this.editingUser).subscribe({
      next: (res: any) => {
        this.addActivity('User', `Created user: ${res?.username || 'New User'}`);
        this.isEditingUser = false;
        this.loadUsers();
        this.loadStats();
      },
      error: (err: any) => {
        alert(err.status === 409 ? '❌ Email already exists.' : '❌ Failed to create user.');
      }
    });
  }

  // ── Vehicles ──
  loadVehicles() {
    this.vehicleService.getVehicles().subscribe(data => {
      this.vehicles = data as any[];
      this.updateStatsCount();
    });
  }

  prepareNewVehicle() {
    this.editingVehicle = { type: 'bike', price: 0, specs: {}, features: [] };
    this.isEditingVehicle = true;
  }

  editVehicle(v: any) {
    this.editingVehicle = {
      ...v,
      galleryInput: v.gallery ? v.gallery.join(', ') : '',
      featuresInput: v.features ? v.features.join(', ') : '',
      engine: v.specs?.['Engine'] || '',
      power:  v.specs?.['Power']  || '',
      mileage: v.specs?.['Mileage'] || v.specs?.['Mileage / Range'] || ''
    };
    this.isEditingVehicle = true;
  }

  saveVehicle() {
    // Convert comma-separated inputs to arrays
    if (this.editingVehicle.galleryInput) {
      this.editingVehicle.gallery = this.editingVehicle.galleryInput
        .split(',').map((u: string) => u.trim()).filter((u: string) => u);
    }
    if (this.editingVehicle.featuresInput) {
      this.editingVehicle.features = this.editingVehicle.featuresInput
        .split(',').map((f: string) => f.trim()).filter((f: string) => f);
    }

    // Build specs object from individual fields
    this.editingVehicle.specs = {
      'Engine':  this.editingVehicle.engine  || 'N/A',
      'Power':   this.editingVehicle.power   || 'N/A',
      'Mileage': this.editingVehicle.mileage || 'N/A'
    };

    const action = this.editingVehicle.id
      ? this.vehicleService.updateVehicle(this.editingVehicle.id, this.editingVehicle)
      : this.vehicleService.createVehicle(this.editingVehicle);

    action.subscribe({
      next: (res: any) => {
        this.addActivity('Vehicle', `${this.editingVehicle.id ? 'Updated' : 'Added'}: ${res?.name || this.editingVehicle.name}`);
        this.isEditingVehicle = false;
        this.loadVehicles();
        this.loadStats();
      },
      error: () => alert('❌ Failed to save vehicle. Backend may be offline.')
    });
  }

  removeVehicle(id: number) {
    if (confirm('Delete this vehicle from the database?')) {
      this.vehicleService.deleteVehicle(id).subscribe({
        next: () => { this.addActivity('Vehicle', `Deleted vehicle ID: ${id}`); this.loadVehicles(); },
        error: () => alert('❌ Cannot delete static baseline vehicles or backend is offline.')
      });
    }
  }

  // ── Gear ──
  loadGear() {
    this.gearService.getAllGear().subscribe(data => {
      this.gearItems = data as any[];
      this.updateStatsCount();
    });
  }

  prepareNewGear() {
    this.editingGear = { price: 0, originalPrice: 0, inStock: true, features: [], specifications: {} };
    this.isEditingGear = true;
  }

  editGear(g: any) {
    this.editingGear = {
      ...g,
      featuresInput: g.features ? g.features.join(', ') : '',
      materialSpec: g.specifications?.['Material'] || '',
      weightSpec:   g.specifications?.['Weight']   || ''
    };
    this.isEditingGear = true;
  }

  saveGear() {
    if (this.editingGear.featuresInput) {
      this.editingGear.features = this.editingGear.featuresInput
        .split(',').map((f: string) => f.trim()).filter((f: string) => f);
    }

    this.editingGear.specifications = {
      'Material': this.editingGear.materialSpec || 'N/A',
      'Weight':   this.editingGear.weightSpec   || 'N/A'
    };

    const action = this.editingGear.id
      ? this.gearService.updateGear(this.editingGear.id, this.editingGear)
      : this.gearService.createGear(this.editingGear);

    action.subscribe({
      next: (res: any) => {
        this.addActivity('Gear', `${this.editingGear.id ? 'Updated' : 'Added'}: ${res?.name || this.editingGear.name}`);
        this.isEditingGear = false;
        this.loadGear();
        this.loadStats();
      },
      error: () => alert('❌ Failed to save gear. Backend may be offline.')
    });
  }

  removeGear(id: number) {
    if (confirm('Delete this gear item from the database?')) {
      this.gearService.deleteGear(id).subscribe({
        next: () => { this.addActivity('Gear', `Deleted gear ID: ${id}`); this.loadGear(); },
        error: () => alert('❌ Cannot delete static baseline items or backend is offline.')
      });
    }
  }

  // ── Helpers ──
  private updateStatsCount() {
    if (this.stats) {
      this.stats.totalVehicles = this.vehicles.length;
      this.stats.totalGear = this.gearItems.length;
    }
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}
