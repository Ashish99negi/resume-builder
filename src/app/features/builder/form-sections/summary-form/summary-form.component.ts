import { Component, DestroyRef, EventEmitter, OnInit, Output, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { debounceTime } from 'rxjs';
import { ResumeStore } from '../../../../core/store/resume.store.store';

@Component({
  selector: 'app-summary-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './summary-form.component.html',
  styleUrls: ['./summary-form.component.scss']
})
export class SummaryFormComponent implements OnInit {
  @Output() formChange = new EventEmitter<void>();

  private fb = inject(FormBuilder);
  private destroyRef = inject(DestroyRef);
  readonly resumeStore = inject(ResumeStore);

  summaryForm!: FormGroup;

  ngOnInit(): void {
    this.summaryForm = this.fb.group({
      summary: ['']
    });

    const personalInfo = this.resumeStore.personalInfo();
    this.summaryForm.patchValue({ summary: personalInfo.summary }, { emitEvent: false });

    this.summaryForm.valueChanges.pipe(debounceTime(300), takeUntilDestroyed(this.destroyRef)).subscribe(value => {
      this.resumeStore.updatePersonalInfo({
        ...this.resumeStore.personalInfo(),
        summary: value.summary
      });
      this.formChange.emit();
    });
  }

  getCharCount(): number {
    return this.summaryForm.get('summary')?.value?.length || 0;
  }
}
