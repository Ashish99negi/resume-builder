import { Component, DestroyRef, EventEmitter, OnInit, Output, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { debounceTime, distinctUntilChanged } from 'rxjs';

import { ResumeStore } from '../../../../core/store/resume.store.store';

@Component({
  selector: 'app-personal-info-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule
  ],
  templateUrl: './personal-info-form.component.html',
  styleUrls: ['./personal-info-form.component.scss']
})
export class PersonalInfoFormComponent implements OnInit {
  @Output() formChange = new EventEmitter<void>();
  @Output() validityChange = new EventEmitter<boolean>();

  private fb = inject(FormBuilder);
  private destroyRef = inject(DestroyRef);
  readonly resumeStore = inject(ResumeStore);

  personalInfoForm!: FormGroup;

  ngOnInit(): void {
    this.initializeForm();
    this.loadFormData();
    this.setupFormSubscription();
    this.validityChange.emit(this.personalInfoForm.valid);
  }

  private initializeForm(): void {
    this.personalInfoForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(2)]],
      title: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      location: [''],
      linkedin: [''],
      github: [''],
      website: ['']
    });
  }

  private loadFormData(): void {
    const personalInfo = this.resumeStore.personalInfo();

    this.personalInfoForm.patchValue(personalInfo, { emitEvent: false });
  }

  private setupFormSubscription(): void {
    this.personalInfoForm.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(value => {
        this.resumeStore.updatePersonalInfo({
          ...value,
          summary: this.resumeStore.personalInfo().summary
        });
        this.formChange.emit();
        this.validityChange.emit(this.personalInfoForm.valid);
      });
  }
}
