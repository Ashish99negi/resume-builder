import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResumeStore } from '../../../core/store/resume.store.store';
import { ThemeService } from '../../../core/services/theme.service';

@Component({
  selector: 'app-modern-template',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './modern-template.component.html',
  styleUrls: ['./modern-template.component.scss']
})
export class ModernTemplateComponent {
  readonly resumeStore = inject(ResumeStore);
  readonly themeService = inject(ThemeService);

  personalInfo = this.resumeStore.personalInfo;
  experience = this.resumeStore.experience;
  education = this.resumeStore.education;
  skills = this.resumeStore.skills;
  projects = this.resumeStore.projects;
  certifications = this.resumeStore.certifications;

  get themeColors() {
    return this.themeService.getThemeColors(this.resumeStore.theme());
  }

  formatDate(date: Date | null): string {
    if (!date) return '';
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric'
    });
  }

  formatDateFull(date: Date | null): string {
    if (!date) return '';
    return new Date(date).toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric'
    });
  }

  getDescriptionPoints(description: string): string[] {
    if (!description) return [];
    return description.split('\n').filter(p => p.trim());
  }
}
