import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-help-center-page',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './help-center-page.html',
  styleUrls: ['./help-center-page.css']
})
export class HelpCenterPage {}
