import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';

import { ResumeStore } from '../../../../core/store/resume.store.store';
import { ThemeService } from '../../../../core/services/theme.service';
import { ColorTheme, TemplateType } from '../../../../core/models/resume.model';

@Component({
  selector: 'app-template-selector',
  standalone: true,
  imports: [
    CommonModule,
    MatSelectModule,
    MatFormFieldModule,
    MatIconModule
  ],
  templateUrl: './template-selector.component.html',
  styleUrls: ['./template-selector.component.scss']
})
export class TemplateSelectorComponent {
  readonly resumeStore = inject(ResumeStore);
  readonly themeService = inject(ThemeService);

  templates = [
    { value: 'modern' as TemplateType, label: 'Modern', icon: 'web' },
    { value: 'classic' as TemplateType, label: 'Classic', icon: 'article' },
    { value: 'minimal' as TemplateType, label: 'Minimal', icon: 'minimize' },
    { value: 'creative' as TemplateType, label: 'Creative', icon: 'palette' }
  ];

  themes: ColorTheme[] = ['blue', 'purple', 'green', 'orange', 'red'];

  onTemplateChange(template: TemplateType): void {
    this.resumeStore.selectTemplate(template);
  }

  onThemeChange(theme: ColorTheme): void {
    this.resumeStore.changeTheme(theme);
    this.themeService.setTheme(theme);
  }

  getThemeName(theme: ColorTheme): string {
    return this.themeService.getThemeDisplayName(theme);
  }

  getThemeColor(theme: ColorTheme): string {
    return this.themeService.getThemeColors(theme).primary;
  }
}
