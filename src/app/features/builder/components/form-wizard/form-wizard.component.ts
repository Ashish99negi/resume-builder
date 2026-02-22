import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { PersonalInfoFormComponent } from '../../form-sections/personal-info-form/personal-info-form.component';
import { ExperienceFormComponent } from '../../form-sections/experience-form/experience-form.component';
import { SkillsFormComponent } from '../../form-sections/skills-form/skills-form.component';
import { EducationFormComponent } from '../../form-sections/education-form/education-form.component';
import { ProjectsFormComponent } from '../../form-sections/projects-form/projects-form.component';
import { SummaryFormComponent } from '../../form-sections/summary-form/summary-form.component';
import { PdfService } from '../../../../core/services/pdf.service';
import { ResumeStore } from '../../../../core/store/resume.store.store';
import { WizardStep } from '../../../../core/models/resume.model';

@Component({
  selector: 'app-form-wizard',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    PersonalInfoFormComponent,
    ExperienceFormComponent,
    SkillsFormComponent,
    EducationFormComponent,
    ProjectsFormComponent,
    SummaryFormComponent
  ],
  templateUrl: './form-wizard.component.html',
  styleUrls: ['./form-wizard.component.scss']
})
export class FormWizardComponent implements OnChanges {
  @Input() currentStep!: WizardStep;
  @Output() stepChange = new EventEmitter<WizardStep>();
  @Output() formChange = new EventEmitter<void>();

  private pdfService = inject(PdfService);
  private resumeStore = inject(ResumeStore);

  steps: WizardStep[] = ['personal', 'experience', 'skills', 'education', 'projects', 'summary'];

  private readonly ALWAYS_VALID_STEPS: WizardStep[] = ['skills', 'summary'];
  isStepValid = true;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['currentStep']) {
      const step = changes['currentStep'].currentValue as WizardStep;
      this.isStepValid = this.ALWAYS_VALID_STEPS.includes(step);
    }
  }

  onValidityChange(isValid: boolean): void {
    this.isStepValid = isValid;
  }

  onFormChange(): void {
    this.formChange.emit();
  }

  goToNextStep(): void {
    const currentIndex = this.steps.indexOf(this.currentStep);
    if (currentIndex < this.steps.length - 1) {
      this.stepChange.emit(this.steps[currentIndex + 1]);
    }
  }

  goToPreviousStep(): void {
    const currentIndex = this.steps.indexOf(this.currentStep);
    if (currentIndex > 0) {
      this.stepChange.emit(this.steps[currentIndex - 1]);
    }
  }

  isFirstStep(): boolean {
    return this.currentStep === 'personal';
  }

  isLastStep(): boolean {
    return this.currentStep === 'summary';
  }

  async downloadPDF(): Promise<void> {
    const previewElement = document.getElementById('modal-resume-preview') || document.getElementById('resume-preview');
    if (previewElement) {
      const personalInfo = this.resumeStore.personalInfo();
      const filename = this.pdfService.generateFilename(personalInfo.fullName || 'Resume');
      await this.pdfService.generatePDF(previewElement, { filename });
    }
  }
}
