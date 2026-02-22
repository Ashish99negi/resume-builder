import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';

import { PersonalInfoComponent } from '../../form-sections/personal-info/personal-info.component';
import { ExperienceFormComponent } from '../../form-sections/experience-form/experience-form.component';
import { EducationFormComponent } from '../../form-sections/education-form/education-form.component';
import { SkillsFormComponent } from '../../form-sections/skills-form/skills-form.component';
import { ProjectsFormComponent } from '../../form-sections/projects-form/projects-form.component';
import { CertificationsFormComponent } from '../../form-sections/certifications-form/certifications-form.component';

@Component({
  selector: 'app-form-panel',
  standalone: true,
  imports: [
    CommonModule,
    MatExpansionModule,
    MatIconModule,
    PersonalInfoComponent,
    ExperienceFormComponent,
    EducationFormComponent,
    SkillsFormComponent,
    ProjectsFormComponent,
    CertificationsFormComponent
  ],
  templateUrl: './form-panel.component.html',
  styleUrls: ['./form-panel.component.scss']
})
export class FormPanelComponent {
  @Output() formChange = new EventEmitter<void>();

  onFormChange(): void {
    this.formChange.emit();
  }
}
