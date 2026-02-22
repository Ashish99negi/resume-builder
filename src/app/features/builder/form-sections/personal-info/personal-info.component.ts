import { Component, EventEmitter, OnInit, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { debounceTime, distinctUntilChanged } from 'rxjs';

import { ResumeStore } from '../../../../core/store/resume.store.store';

@Component({
  selector: 'app-personal-info',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule
  ],
  templateUrl: './personal-info.component.html',
  styleUrls: ['./personal-info.component.scss']
})
export class PersonalInfoComponent implements OnInit {
  @Output() formChange = new EventEmitter<void>();

  private fb = inject(FormBuilder);
  readonly resumeStore = inject(ResumeStore);

  personalInfoForm!: FormGroup;

  ngOnInit(): void {
    this.initializeForm();
    this.loadFormData();
    this.setupFormSubscription();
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
      website: [''],
      summary: ['', Validators.maxLength(500)]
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
        distinctUntilChanged()
      )
      .subscribe(value => {
        if (this.personalInfoForm.valid) {
          this.resumeStore.updatePersonalInfo(value);
          this.formChange.emit();
        }
      });
  }

  getCharacterCount(fieldName: string): number {
    const value = this.personalInfoForm.get(fieldName)?.value || '';
    return value.length;
  }
}
