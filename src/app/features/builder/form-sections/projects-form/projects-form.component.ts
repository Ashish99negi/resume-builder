import { Component, DestroyRef, EventEmitter, OnInit, Output, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { ResumeStore } from '../../../../core/store/resume.store.store';
import { createEmptyProject, Project } from '../../../../core/models/resume.model';

@Component({
  selector: 'app-projects-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './projects-form.component.html',
  styleUrls: ['./projects-form.component.scss']
})
export class ProjectsFormComponent implements OnInit {
  @Output() formChange = new EventEmitter<void>();
  @Output() validityChange = new EventEmitter<boolean>();

  private fb = inject(FormBuilder);
  private destroyRef = inject(DestroyRef);
  readonly resumeStore = inject(ResumeStore);

  projects: Project[] = [];
  editingForms: Map<string, FormGroup> = new Map();
  techInputs: Map<string, string> = new Map();

  ngOnInit(): void {
    this.loadProjects();
    this.emitValidity();
  }

  private emitValidity(): void {
    const allValid = this.editingForms.size === 0 ||
      Array.from(this.editingForms.values()).every(f => f.valid);
    this.validityChange.emit(allValid);
  }

  private loadProjects(): void {
    this.projects = this.resumeStore.projects();
    this.projects.forEach(project => {
      if (!this.editingForms.has(project.id)) {
        this.createFormForProject(project);
      }
    });
  }

  private createFormForProject(project: Project): void {
    const form = this.fb.group({
      name: [project.name, Validators.required],
      description: [project.description, [Validators.required, Validators.maxLength(500)]],
      url: [project.url],
      github: [project.github],
      startDate: [project.startDate],
      endDate: [{ value: project.endDate, disabled: project.current }],
      current: [project.current]
    });

    form.get('current')?.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(isCurrent => {
      const endDateControl = form.get('endDate');
      if (isCurrent) {
        endDateControl?.disable();
        endDateControl?.setValue(null);
      } else {
        endDateControl?.enable();
      }
      this.updateProject(project.id, form);
      this.emitValidity();
    });

    form.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.updateProject(project.id, form);
      this.emitValidity();
    });

    this.editingForms.set(project.id, form);
    this.techInputs.set(project.id, '');
  }

  addProject(): void {
    const newProject = createEmptyProject();
    this.resumeStore.addProject(newProject);
    this.projects = this.resumeStore.projects();
    this.createFormForProject(newProject);
    this.emitValidity();
    this.formChange.emit();
  }

  removeProject(id: string): void {
    if (confirm('Remove this project?')) {
      this.resumeStore.removeProject(id);
      this.editingForms.delete(id);
      this.techInputs.delete(id);
      this.projects = this.resumeStore.projects();
      this.emitValidity();
      this.formChange.emit();
    }
  }

  private updateProject(id: string, form: FormGroup): void {
    if (form.valid) {
      const formValue = form.getRawValue();
      const project = this.projects.find(p => p.id === id);
      if (project) {
        this.resumeStore.updateProject(id, {
          ...formValue,
          technologies: project.technologies
        });
        this.formChange.emit();
      }
    }
  }

  addTechnology(projectId: string): void {
    const input = this.techInputs.get(projectId)?.trim();
    if (input) {
      const project = this.projects.find(p => p.id === projectId);
      if (project && !project.technologies.includes(input)) {
        const updatedTechnologies = [...project.technologies, input];
        this.resumeStore.updateProject(projectId, { technologies: updatedTechnologies });
        this.projects = this.resumeStore.projects();
        this.techInputs.set(projectId, '');
        this.formChange.emit();
      }
    }
  }

  removeTechnology(projectId: string, tech: string): void {
    const project = this.projects.find(p => p.id === projectId);
    if (project) {
      const updatedTechnologies = project.technologies.filter(t => t !== tech);
      this.resumeStore.updateProject(projectId, { technologies: updatedTechnologies });
      this.projects = this.resumeStore.projects();
      this.formChange.emit();
    }
  }

  onTechKeyPress(event: KeyboardEvent, projectId: string): void {
    if (event.key === 'Enter') {
      event.preventDefault();
      this.addTechnology(projectId);
    }
  }

  getForm(id: string): FormGroup {
    return this.editingForms.get(id)!;
  }

  getTechInput(id: string): string {
    return this.techInputs.get(id) || '';
  }

  setTechInput(id: string, value: string): void {
    this.techInputs.set(id, value);
  }

  getTechnologies(id: string): string[] {
    const project = this.projects.find(p => p.id === id);
    return project?.technologies || [];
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
      this.resumeStore.updateProject(id, { [field]: date });
      this.projects = this.resumeStore.projects();
      this.formChange.emit();
    }
  }
}
