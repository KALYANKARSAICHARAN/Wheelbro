import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-resources-page',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './resources-page.html',
  styleUrls: ['./resources-page.css']
})
export class ResourcesPage {}
