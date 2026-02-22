import { Component, computed, inject, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ResumeStore } from '../../../../core/store/resume.store.store';
import { ThemeService } from '../../../../core/services/theme.service';
import { TemplateType, ColorTheme } from '../../../../core/models/resume.model';

import { ModernTemplateComponent } from '../../../templates/modern-template/modern-template.component';
import { ClassicTemplateComponent } from '../../../templates/classic-template/classic-template.component';
import { MinimalTemplateComponent } from '../../../templates/minimal-template/minimal-template.component';
import { CreativeTemplateComponent } from '../../../templates/creative-template/creative-template.component';
import { ProfessionalTemplateComponent } from '../../../templates/professional-template/professional-template.component';
import { ExecutiveTemplateComponent } from '../../../templates/executive-template/executive-template.component';
import { DeveloperTemplateComponent } from '../../../templates/developer-template/developer-template.component';
import { CompactTemplateComponent } from '../../../templates/compact-template/compact-template.component';
import { TimelineTemplateComponent } from '../../../templates/timeline-template/timeline-template.component';

interface TemplateOption {
  value: TemplateType;
  label: string;
  description: string;
}

interface ThemeOption {
  value: ColorTheme;
  label: string;
}

@Component({
  selector: 'app-preview-panel',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ModernTemplateComponent,
    ClassicTemplateComponent,
    MinimalTemplateComponent,
    CreativeTemplateComponent,
    ProfessionalTemplateComponent,
    ExecutiveTemplateComponent,
    DeveloperTemplateComponent,
    CompactTemplateComponent,
    TimelineTemplateComponent
  ],
  template: `
    <div class="preview-panel">
      <!-- Preview Header -->
      <div class="preview-header">
        <h2 class="preview-title">Preview</h2>
      </div>

      <!-- Template & Theme Selectors -->
      <!-- <div class="controls-section">
        <div class="form-group">
          <label class="form-label">Template</label>
          <div class="custom-select-wrapper">
            <select
              class="custom-select"
              [value]="selectedTemplate()"
              (change)="onTemplateChange($event)">
              <option *ngFor="let template of templates" [value]="template.value">
                {{ template.label }}
              </option>
            </select>
            <div class="select-arrow">▼</div>
          </div>
          <p class="form-help-text">{{ getTemplateDescription() }}</p>
        </div>

        <div class="form-group">
          <label class="form-label">Color Theme</label>
          <div class="custom-select-wrapper">
            <select
              class="custom-select"
              [value]="currentTheme()"
              (change)="onThemeChange($event)">
              <option *ngFor="let theme of themes" [value]="theme.value">
                {{ theme.label }}
              </option>
            </select>
            <div class="select-arrow">▼</div>
          </div>
        </div>
      </div> -->

      <!-- Preview Container -->
      <div class="preview-scroll-area">
        <div class="preview-container" (click)="openFullPreview()">
          <div class="preview-wrapper">
            <div class="thumbnail-content">
              @switch (selectedTemplate()) {
                @case ('modern') {
                  <app-modern-template />
                }
                @case ('classic') {
                  <app-classic-template />
                }
                @case ('minimal') {
                  <app-minimal-template />
                }
                @case ('creative') {
                  <app-creative-template />
                }
                @case ('professional') {
                  <app-professional-template />
                }
                @case ('executive') {
                  <app-executive-template />
                }
                @case ('developer') {
                  <app-developer-template />
                }
                @case ('compact') {
                  <app-compact-template />
                }
                @case ('timeline') {
                  <app-timeline-template />
                }
                @default {
                  <app-modern-template />
                }
              }
            </div>
          </div>
          <div class="preview-overlay">
            <div class="overlay-content">
              <span class="eye-icon">👁️</span>
              <p>Click to View Full Size</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Action Button -->
      <div class="preview-footer">
        <button class="view-full-btn" (click)="openFullPreview(); $event.stopPropagation();">
          <span class="btn-icon">👁️</span>
          View Full Preview
        </button>
      </div>
    </div>
  `,
  styles: [`
    .preview-panel {
      height: 100vh;
      display: flex;
      flex-direction: column;
      background: #f8f9fa;
      border-left: 1px solid #e0e0e0;
      overflow: hidden;
    }

    /* Header */
    .preview-header {
      padding: 1rem 1rem 1rem;
      background: white;
      border-bottom: 1px solid #e0e0e0;
      flex-shrink: 0;
    }

    .preview-title {
      font-size: 1.25rem;
      font-weight: 700;
      color: #1a1a1a;
      margin: 0;
    }

    /* Controls Section */
    .controls-section {
      padding: 1rem;
      background: white;
      border-bottom: 1px solid #e0e0e0;
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
      flex-shrink: 0;
    }

    /* Form Group */
    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .form-label {
      font-size: 0.875rem;
      font-weight: 600;
      color: #374151;
      letter-spacing: 0.01em;
    }

    /* Custom Select Styling */
    .custom-select-wrapper {
      position: relative;
      width: 100%;
    }

    .custom-select {
      width: 100%;
      padding: 0.75rem 2.5rem 0.75rem 1rem;
      font-size: 0.9375rem;
      font-weight: 500;
      color: #1f2937;
      background: white;
      border: 1.5px solid #d1d5db;
      border-radius: 8px;
      cursor: pointer;
      appearance: none;
      transition: all 0.2s ease;
      outline: none;
    }

    .custom-select:hover {
      border-color: #9ca3af;
    }

    .custom-select:focus {
      border-color: #3B82F6;
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
    }

    .select-arrow {
      position: absolute;
      right: 1rem;
      top: 50%;
      transform: translateY(-50%);
      pointer-events: none;
      color: #6b7280;
      font-size: 0.75rem;
    }

    .form-help-text {
      font-size: 0.8125rem;
      color: #6b7280;
      margin: 0;
      line-height: 1.4;
    }

    /* Preview Scroll Area */
    .preview-scroll-area {
      flex: 1;
      overflow-y: auto;
      overflow-x: hidden;
      padding: 1.5rem;
      min-height: 0;
    }

    /* Preview Container */
    .preview-container {
      width: 100%;
      cursor: pointer;
      position: relative;
      background: white;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1),
                  0 2px 4px -1px rgba(0, 0, 0, 0.06);
      border-radius: 8px;
      overflow: hidden;
    }

    .preview-container:hover .preview-overlay {
      opacity: 1;
    }

    .preview-wrapper {
      width: 100%;
      overflow: hidden;
      position: relative;
    }

    /* Thumbnail Scaling */
    .thumbnail-content {
      transform: scale(0.35);
      transform-origin: top center;
      width: 285.71%;
      margin-left: -92.86%;
      padding-bottom: 141.4%;
      position: relative;
    }

    .thumbnail-content > * {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
    }

    .preview-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.6);
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: opacity 0.3s ease;
      border-radius: 8px;
      pointer-events: none;
    }

    .overlay-content {
      text-align: center;
      color: white;
    }

    .eye-icon {
      font-size: 3rem;
      display: block;
      margin-bottom: 0.5rem;
    }

    .overlay-content p {
      font-size: 1.125rem;
      font-weight: 600;
      margin: 0;
    }

    /* Preview Footer */
    .preview-footer {
      padding: 1.5rem;
      background: white;
      border-top: 1px solid #e0e0e0;
      flex-shrink: 0;
    }

    .view-full-btn {
      width: 100%;
      padding: 0.875rem 1.5rem;
      font-size: 1rem;
      font-weight: 600;
      color: white;
      background: linear-gradient(135deg, #3B82F6 0%, #2563EB 100%);
      border: none;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.75rem;
      box-shadow: 0 4px 6px -1px rgba(59, 130, 246, 0.3);
    }

    .view-full-btn:hover {
      background: linear-gradient(135deg, #2563EB 0%, #1d4ed8 100%);
      box-shadow: 0 6px 8px -1px rgba(59, 130, 246, 0.4);
      transform: translateY(-1px);
    }

    .view-full-btn:active {
      transform: translateY(0);
      box-shadow: 0 2px 4px -1px rgba(59, 130, 246, 0.3);
    }

    .btn-icon {
      font-size: 1.25rem;
    }

    /* Scrollbar Styling */
    .preview-scroll-area::-webkit-scrollbar {
      width: 8px;
    }

    .preview-scroll-area::-webkit-scrollbar-track {
      background: #f1f5f9;
      border-radius: 4px;
    }

    .preview-scroll-area::-webkit-scrollbar-thumb {
      background: #cbd5e1;
      border-radius: 4px;
    }

    .preview-scroll-area::-webkit-scrollbar-thumb:hover {
      background: #94a3b8;
    }

    /* Responsive Adjustments */
    @media (max-width: 1600px) {
      .thumbnail-content {
        transform: scale(0.32);
        width: 312.5%;
        margin-left: -106.25%;
      }
    }

    @media (max-width: 1400px) {
      .thumbnail-content {
        transform: scale(0.28);
        width: 357.14%;
        margin-left: -128.57%;
      }
    }

    @media (max-width: 1200px) {
      .thumbnail-content {
        transform: scale(0.25);
        width: 400%;
        margin-left: -150%;
      }
    }
  `]
})
export class PreviewPanelComponent {
  private resumeStore = inject(ResumeStore);
  private themeService = inject(ThemeService);

  previewModalOpen = output<void>();

  selectedTemplate = computed(() => this.resumeStore.selectedTemplate());
  currentTheme = computed(() => this.resumeStore.theme());

  templates: TemplateOption[] = [
    {
      value: 'modern',
      label: 'Modern',
      description: 'Clean and professional design with compact layout'
    },
    {
      value: 'classic',
      label: 'Classic',
      description: 'Traditional serif design with timeless elegance'
    },
    {
      value: 'minimal',
      label: 'Minimal',
      description: 'Minimalist sidebar layout with focus on content'
    },
    {
      value: 'creative',
      label: 'Creative',
      description: 'Bold gradient design for creative professionals'
    },
    {
      value: 'professional',
      label: 'Professional',
      description: 'Two-column layout with red accent for sales & retail'
    },
    {
      value: 'executive',
      label: 'Executive',
      description: 'Corporate blue style for management positions'
    },
    {
      value: 'developer',
      label: 'Developer',
      description: 'Tech-focused design with dark header for engineers'
    },
    {
      value: 'compact',
      label: 'Compact',
      description: 'Maximum content density with sidebar navigation'
    },
    {
      value: 'timeline',
      label: 'Timeline',
      description: 'Visual career journey with timeline markers'
    }
  ];

  themes: ThemeOption[] = [
    { value: 'blue', label: 'Ocean Blue' },
    { value: 'purple', label: 'Royal Purple' },
    { value: 'green', label: 'Forest Green' },
    { value: 'orange', label: 'Sunset Orange' },
    { value: 'red', label: 'Ruby Red' }
  ];

  onTemplateChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    const template = select.value as TemplateType;
    this.resumeStore.selectTemplate(template);
  }

  onThemeChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    const theme = select.value as ColorTheme;
    this.resumeStore.changeTheme(theme);
    this.themeService.setTheme(theme);
  }

  getTemplateDescription(): string {
    const template = this.templates.find(t => t.value === this.selectedTemplate());
    return template?.description || '';
  }

  openFullPreview(): void {
    this.previewModalOpen.emit();
  }
}
