import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { WizardStep } from '../../../../core/models/resume.model';

interface StepConfig {
  id: WizardStep;
  number: number;
  label: string;
  icon: string;
}

@Component({
  selector: 'app-stepper-panel',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatButtonModule],
  templateUrl: './stepper-panel.component.html',
  styleUrls: ['./stepper-panel.component.scss']
})
export class StepperPanelComponent {
  @Input() currentStep!: WizardStep;
  @Output() stepChange = new EventEmitter<WizardStep>();
  @Output() startOver = new EventEmitter<void>();

  steps: StepConfig[] = [
    { id: 'personal', number: 1, label: 'Personal Info', icon: 'person' },
    { id: 'experience', number: 2, label: 'Experience', icon: 'work' },
    { id: 'skills', number: 3, label: 'Skills', icon: 'stars' },
    { id: 'education', number: 4, label: 'Education', icon: 'school' },
    { id: 'projects', number: 5, label: 'Projects', icon: 'code' },
    { id: 'summary', number: 6, label: 'Summary', icon: 'description' }
  ];

  selectStep(stepId: WizardStep): void {
    this.stepChange.emit(stepId);
  }

  onStartOver(): void {
    this.startOver.emit();
  }

  isStepActive(stepId: WizardStep): boolean {
    return this.currentStep === stepId;
  }

  isStepCompleted(stepId: WizardStep): boolean {
    const currentIndex = this.steps.findIndex(s => s.id === this.currentStep);
    const stepIndex = this.steps.findIndex(s => s.id === stepId);
    return stepIndex < currentIndex;
  }
}
