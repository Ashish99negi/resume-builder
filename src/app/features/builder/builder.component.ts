import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { WizardStep } from '../../core/models/resume.model';
import { StorageService } from '../../core/services/storage.service';
import { ResumeStore } from '../../core/store/resume.store.store';
import { ThemeService } from '../../core/services/theme.service';

import { StepperPanelComponent } from './components/stepper-panel/stepper-panel.component';
import { FormWizardComponent } from './components/form-wizard/form-wizard.component';
import { PreviewPanelComponent } from './components/preview-panel/preview-panel.component';
import { PreviewModalComponent } from './components/preview-modal/preview-modal.component';

@Component({
  selector: 'app-builder',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    StepperPanelComponent,
    FormWizardComponent,
    PreviewPanelComponent,
    PreviewModalComponent
  ],
  templateUrl: './builder.component.html',
  styleUrls: ['./builder.component.scss']
})
export class BuilderComponent implements OnInit {
  private dialog = inject(MatDialog);
  private storageService = inject(StorageService);
  private resumeStore = inject(ResumeStore);
  private themeService = inject(ThemeService);

  currentStep: WizardStep = 'personal';

  ngOnInit(): void {
    const savedResume = this.storageService.loadResume();
    if (savedResume) {
      this.resumeStore.loadResumeState(savedResume);
      this.themeService.setTheme(savedResume.theme);
    }
  }

  onStepChange(step: WizardStep): void {
    this.currentStep = step;
  }

  onFormChange(): void {
    this.storageService.saveResume(this.resumeStore.getResumeState());
  }

  onStartOver(): void {
    if (confirm('Are you sure you want to start over? All your resume data will be cleared.')) {
      this.resumeStore.clearResume();
      this.storageService.clearResume();
      this.currentStep = 'personal';
    }
  }

  openPreviewModal(): void {
    this.dialog.open(PreviewModalComponent, {
      width: '95vw',
      maxWidth: '1400px',
      height: '95vh',
      panelClass: 'preview-modal-container',
      autoFocus: false,
      restoreFocus: false
    });
  }
}
