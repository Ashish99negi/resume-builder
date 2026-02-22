import { Component, DestroyRef, EventEmitter, OnInit, Output, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatCardModule } from '@angular/material/card';

import { ResumeStore } from '../../../../core/store/resume.store.store';
import { createEmptyCertification, Certification } from '../../../../core/models/resume.model';

@Component({
  selector: 'app-certifications-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatCardModule
  ],
  templateUrl: './certifications-form.component.html',
  styleUrls: ['./certifications-form.component.scss']
})
export class CertificationsFormComponent implements OnInit {
  @Output() formChange = new EventEmitter<void>();

  private fb = inject(FormBuilder);
  private destroyRef = inject(DestroyRef);
  readonly resumeStore = inject(ResumeStore);

  certifications: Certification[] = [];
  editingForms: Map<string, FormGroup> = new Map();

  ngOnInit(): void {
    this.loadCertifications();
  }

  private loadCertifications(): void {
    this.certifications = this.resumeStore.certifications();
    this.certifications.forEach(cert => {
      if (!this.editingForms.has(cert.id)) {
        this.createFormForCertification(cert);
      }
    });
  }

  private createFormForCertification(certification: Certification): void {
    const form = this.fb.group({
      name: [certification.name, Validators.required],
      issuer: [certification.issuer, Validators.required],
      issueDate: [certification.issueDate, Validators.required],
      expiryDate: [certification.expiryDate],
      credentialId: [certification.credentialId],
      url: [certification.url]
    });

    form.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.updateCertification(certification.id, form);
    });

    this.editingForms.set(certification.id, form);
  }

  addCertification(): void {
    const newCertification = createEmptyCertification();
    this.resumeStore.addCertification(newCertification);
    this.certifications = this.resumeStore.certifications();
    this.createFormForCertification(newCertification);
    this.formChange.emit();
  }

  removeCertification(id: string): void {
    if (confirm('Are you sure you want to remove this certification?')) {
      this.resumeStore.removeCertification(id);
      this.editingForms.delete(id);
      this.certifications = this.resumeStore.certifications();
      this.formChange.emit();
    }
  }

  private updateCertification(id: string, form: FormGroup): void {
    if (form.valid) {
      const formValue = form.value;
      this.resumeStore.updateCertification(id, formValue);
      this.formChange.emit();
    }
  }

  getForm(id: string): FormGroup {
    return this.editingForms.get(id)!;
  }
}
