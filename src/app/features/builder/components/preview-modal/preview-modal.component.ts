import { Component, Inject, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { ResumeStore } from '../../../../core/store/resume.store.store';
import { PdfService } from '../../../../core/services/pdf.service';
import { ModernTemplateComponent } from '../../../templates/modern-template/modern-template.component';
import { ClassicTemplateComponent } from '../../../templates/classic-template/classic-template.component';
import { MinimalTemplateComponent } from '../../../templates/minimal-template/minimal-template.component';
import { CreativeTemplateComponent } from '../../../templates/creative-template/creative-template.component';
import { ProfessionalTemplateComponent } from '../../../templates/professional-template/professional-template.component';
import { ExecutiveTemplateComponent } from '../../../templates/executive-template/executive-template.component';
import { DeveloperTemplateComponent } from '../../../templates/developer-template/developer-template.component';
import { CompactTemplateComponent } from '../../../templates/compact-template/compact-template.component';
import { TimelineTemplateComponent } from '../../../templates/timeline-template/timeline-template.component';

@Component({
  selector: 'app-preview-modal',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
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
  templateUrl: './preview-modal.component.html',
  styleUrls: ['./preview-modal.component.scss']
})
export class PreviewModalComponent {
  readonly resumeStore = inject(ResumeStore);
  private pdfService = inject(PdfService);
  private dialogRef = inject(MatDialogRef<PreviewModalComponent>);

  constructor(@Inject(MAT_DIALOG_DATA) public data: any) {}

  close(): void {
    this.dialogRef.close();
  }

  async downloadPDF(): Promise<void> {
    const previewElement = document.getElementById('modal-resume-preview');
    if (previewElement) {
      const personalInfo = this.resumeStore.personalInfo();
      const filename = this.pdfService.generateFilename(personalInfo.fullName || 'Resume');
      await this.pdfService.generatePDF(previewElement, { filename });
    }
  }
}
