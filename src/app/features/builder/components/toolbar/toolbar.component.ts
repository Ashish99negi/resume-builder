import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatMenuModule } from '@angular/material/menu';
import { MatSnackBar } from '@angular/material/snack-bar';

import { PdfService } from '../../../../core/services/pdf.service';
import { ResumeStore } from '../../../../core/store/resume.store.store';

@Component({
  selector: 'app-toolbar',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule,
    MatTooltipModule,
    MatMenuModule
  ],
  templateUrl: './toolbar.component.html',
  styleUrls: ['./toolbar.component.scss']
})
export class ToolbarComponent {
  @Input() completionPercentage = 0;
  @Output() save = new EventEmitter<void>();
  @Output() clear = new EventEmitter<void>();
  @Output() goHome = new EventEmitter<void>();

  private pdfService = inject(PdfService);
  private snackBar = inject(MatSnackBar);
  private resumeStore = inject(ResumeStore);

  isExporting = false;

  onSave(): void {
    this.save.emit();
  }

  onClear(): void {
    this.clear.emit();
  }

  onGoHome(): void {
    this.goHome.emit();
  }

  async onExportPDF(): Promise<void> {
    this.isExporting = true;

    try {
      const previewElement = document.getElementById('resume-preview');

      if (!previewElement) {
        throw new Error('Preview element not found');
      }

      const personalInfo = this.resumeStore.personalInfo();
      const filename = this.pdfService.generateFilename(
        personalInfo.fullName || 'Resume'
      );

      const success = await this.pdfService.generatePDF(previewElement, {
        filename,
        quality: 2,
        format: 'a4',
        orientation: 'portrait'
      });

      if (success) {
        this.snackBar.open('PDF downloaded successfully!', 'Close', {
          duration: 3000,
          horizontalPosition: 'end',
          verticalPosition: 'bottom'
        });
      } else {
        throw new Error('PDF generation failed');
      }
    } catch (error) {
      console.error('Error exporting PDF:', error);
      this.snackBar.open('Failed to export PDF. Please try again.', 'Close', {
        duration: 3000,
        horizontalPosition: 'end',
        verticalPosition: 'bottom'
      });
    } finally {
      this.isExporting = false;
    }
  }

  async onPrint(): Promise<void> {
    try {
      const previewElement = document.getElementById('resume-preview');

      if (!previewElement) {
        throw new Error('Preview element not found');
      }

      await this.pdfService.printResume(previewElement);
    } catch (error) {
      console.error('Error printing resume:', error);
      this.snackBar.open('Failed to print. Please try again.', 'Close', {
        duration: 3000,
        horizontalPosition: 'end',
        verticalPosition: 'bottom'
      });
    }
  }
}
