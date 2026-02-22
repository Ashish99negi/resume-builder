import { Component, EventEmitter, OnInit, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatSelectModule } from '@angular/material/select';

import { ResumeStore } from '../../../../core/store/resume.store.store';
import { createEmptySkill, Skill } from '../../../../core/models/resume.model';

@Component({
  selector: 'app-skills-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatSelectModule
  ],
  templateUrl: './skills-form.component.html',
  styleUrls: ['./skills-form.component.scss']
})
export class SkillsFormComponent implements OnInit {
  @Output() formChange = new EventEmitter<void>();

  private fb = inject(FormBuilder);
  readonly resumeStore = inject(ResumeStore);

  skillForm!: FormGroup;
  skills: Skill[] = [];

  skillLevels = [
    { value: 'beginner', label: 'Beginner' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced', label: 'Advanced' },
    { value: 'expert', label: 'Expert' }
  ];

  ngOnInit(): void {
    this.initializeForm();
    this.loadSkills();
  }

  private initializeForm(): void {
    this.skillForm = this.fb.group({
      name: ['', Validators.required],
      level: ['intermediate'],
      category: ['']
    });
  }

  private loadSkills(): void {
    this.skills = this.resumeStore.skills();
  }

  addSkill(): void {
    if (this.skillForm.valid) {
      const skill = createEmptySkill();
      const formValue = this.skillForm.value;
      this.resumeStore.addSkill({ ...skill, ...formValue });
      this.skills = this.resumeStore.skills();
      this.skillForm.reset({ level: 'intermediate' });
      this.formChange.emit();
    }
  }

  removeSkill(id: string): void {
    this.resumeStore.removeSkill(id);
    this.skills = this.resumeStore.skills();
    this.formChange.emit();
  }

  onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      event.preventDefault();
      this.addSkill();
    }
  }
}
