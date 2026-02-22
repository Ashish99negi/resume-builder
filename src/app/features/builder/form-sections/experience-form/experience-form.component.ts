import { Component, DestroyRef, EventEmitter, OnInit, Output, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { ResumeStore } from '../../../../core/store/resume.store.store';
import { createEmptyExperience, Experience } from '../../../../core/models/resume.model';

@Component({
  selector: 'app-experience-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './experience-form.component.html',
  styleUrls: ['./experience-form.component.scss']
})
export class ExperienceFormComponent implements OnInit {
  @Output() formChange = new EventEmitter<void>();
  @Output() validityChange = new EventEmitter<boolean>();

  private fb = inject(FormBuilder);
  private destroyRef = inject(DestroyRef);
  readonly resumeStore = inject(ResumeStore);

  experiences: Experience[] = [];
  editingForms: Map<string, FormGroup> = new Map();

  ngOnInit(): void {
    this.loadExperiences();
    this.emitValidity();
  }

  private emitValidity(): void {
    const allValid = this.editingForms.size === 0 ||
      Array.from(this.editingForms.values()).every(f => f.valid);
    this.validityChange.emit(allValid);
  }

  private loadExperiences(): void {
    this.experiences = this.resumeStore.experience();
    this.experiences.forEach(exp => {
      if (!this.editingForms.has(exp.id)) {
        this.createFormForExperience(exp);
      }
    });
  }

  private createFormForExperience(experience: Experience): void {
    const form = this.fb.group({
      company: [experience.company, Validators.required],
      position: [experience.position, Validators.required],
      location: [experience.location],
      startDate: [experience.startDate],
      endDate: [{ value: experience.endDate, disabled: experience.current }],
      current: [experience.current],
      description: [experience.description, Validators.maxLength(500)]
    });

    form.get('current')?.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(isCurrent => {
      const endDateControl = form.get('endDate');
      if (isCurrent) {
        endDateControl?.disable();
        endDateControl?.setValue(null);
      } else {
        endDateControl?.enable();
      }
      this.updateExperience(experience.id, form);
      this.emitValidity();
    });

    form.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.updateExperience(experience.id, form);
      this.emitValidity();
    });

    this.editingForms.set(experience.id, form);
  }

  addExperience(): void {
    const newExperience = createEmptyExperience();
    this.resumeStore.addExperience(newExperience);
    this.experiences = this.resumeStore.experience();
    this.createFormForExperience(newExperience);
    this.emitValidity();
    this.formChange.emit();
  }

  removeExperience(id: string): void {
    if (confirm('Remove this experience?')) {
      this.resumeStore.removeExperience(id);
      this.editingForms.delete(id);
      this.experiences = this.resumeStore.experience();
      this.emitValidity();
      this.formChange.emit();
    }
  }

  private updateExperience(id: string, form: FormGroup): void {
    if (form.valid) {
      const formValue = form.getRawValue();
      this.resumeStore.updateExperience(id, formValue);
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
      this.resumeStore.updateExperience(id, { [field]: date });
      this.experiences = this.resumeStore.experience();
      this.formChange.emit();
    }
  }
}
