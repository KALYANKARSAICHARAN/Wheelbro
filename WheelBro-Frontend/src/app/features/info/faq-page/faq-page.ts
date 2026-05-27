import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-faq-page',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './faq-page.html',
  styleUrls: ['./faq-page.css']
})
export class FaqPage {}
