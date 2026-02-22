import { Component, DestroyRef, EventEmitter, OnInit, Output, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { ResumeStore } from '../../../../core/store/resume.store.store';
import { createEmptyEducation, Education } from '../../../../core/models/resume.model';

@Component({
  selector: 'app-education-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './education-form.component.html',
  styleUrls: ['./education-form.component.scss']
})
export class EducationFormComponent implements OnInit {
  @Output() formChange = new EventEmitter<void>();
  @Output() validityChange = new EventEmitter<boolean>();

  private fb = inject(FormBuilder);
  private destroyRef = inject(DestroyRef);
  readonly resumeStore = inject(ResumeStore);

  educationList: Education[] = [];
  editingForms: Map<string, FormGroup> = new Map();

  ngOnInit(): void {
    this.loadEducation();
    this.emitValidity();
  }

  private emitValidity(): void {
    const allValid = this.editingForms.size === 0 ||
      Array.from(this.editingForms.values()).every(f => f.valid);
    this.validityChange.emit(allValid);
  }

  private loadEducation(): void {
    this.educationList = this.resumeStore.education();
    this.educationList.forEach(edu => {
      if (!this.editingForms.has(edu.id)) {
        this.createFormForEducation(edu);
      }
    });
  }

  private createFormForEducation(education: Education): void {
    const form = this.fb.group({
      institution: [education.institution, Validators.required],
      degree: [education.degree, Validators.required],
      field: [education.field, Validators.required],
      location: [education.location],
      startDate: [education.startDate],
      endDate: [{ value: education.endDate, disabled: education.current }],
      current: [education.current],
      gpa: [education.gpa],
      description: [education.description, Validators.maxLength(300)]
    });

    form.get('current')?.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(isCurrent => {
      const endDateControl = form.get('endDate');
      if (isCurrent) {
        endDateControl?.disable();
        endDateControl?.setValue(null);
      } else {
        endDateControl?.enable();
      }
      this.updateEducation(education.id, form);
      this.emitValidity();
    });

    form.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.updateEducation(education.id, form);
      this.emitValidity();
    });

    this.editingForms.set(education.id, form);
  }

  addEducation(): void {
    const newEducation = createEmptyEducation();
    this.resumeStore.addEducation(newEducation);
    this.educationList = this.resumeStore.education();
    this.createFormForEducation(newEducation);
    this.emitValidity();
    this.formChange.emit();
  }

  removeEducation(id: string): void {
    if (confirm('Remove this education?')) {
      this.resumeStore.removeEducation(id);
      this.editingForms.delete(id);
      this.educationList = this.resumeStore.education();
      this.emitValidity();
      this.formChange.emit();
    }
  }

  private updateEducation(id: string, form: FormGroup): void {
    if (form.valid) {
      const formValue = form.getRawValue();
      this.resumeStore.updateEducation(id, formValue);
      this.formChange.emit();
    }
  }

  getForm(id: string): FormGroup {
    return this.editingForms.get(id)!;
  }

  getCharacterCount(id: string, fieldName: string): number {
    const form = this.editingForms.get(id);
    const value = form?.get(fieldName)?.value || '';
    return value.length;
  }

  formatDateForInput(date: Date | null): string {
    if (!date) return '';
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    return `${year}-${month}`;
  }

  onDateChange(id: string, field: string, event: Event): void {
    const input = event.target as HTMLInputElement;
    const value = input.value;
    if (value) {
      const [year, month] = value.split('-');
      const date = new Date(parseInt(year), parseInt(month) - 1, 1);
      this.resumeStore.updateEducation(id, { [field]: date });
      this.educationList = this.resumeStore.education();
      this.formChange.emit();
    }
  }
}
