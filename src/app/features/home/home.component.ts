import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  features = [
    {
      icon: 'edit_note',
      title: 'Easy to Use',
      description: 'Intuitive interface with real-time preview as you type'
    },
    // {
    //   icon: 'palette',
    //   title: 'Multiple Templates',
    //   description: 'Choose from modern, classic, minimal, and creative designs'
    // },
    {
      icon: 'picture_as_pdf',
      title: 'Export to PDF',
      description: 'Download your resume as a professional PDF document'
    },
    {
      icon: 'save',
      title: 'Auto-Save',
      description: 'Your progress is automatically saved to your browser'
    },
    // {
    //   icon: 'color_lens',
    //   title: 'Customizable Themes',
    //   description: 'Personalize colors to match your style'
    // },
    // {
    //   icon: 'devices',
    //   title: 'Responsive Design',
    //   description: 'Works seamlessly on desktop, tablet, and mobile'
    // }
  ];

  templates = [
    { name: 'Modern', description: 'Clean and contemporary design' },
    { name: 'Classic', description: 'Traditional and professional' },
    { name: 'Minimal', description: 'Simple and elegant' },
    { name: 'Creative', description: 'Bold and unique' }
  ];

  constructor(private router: Router) {}

  navigateToBuilder(): void {
    this.router.navigate(['/builder']);
  }
}
