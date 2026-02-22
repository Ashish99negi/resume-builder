import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResumeStore } from '../../../core/store/resume.store.store';
import { Skill } from '../../../core/models/resume.model';

@Component({
  selector: 'app-professional-template',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="professional-resume">
      <!-- Header -->
      <header class="resume-header">
        <h1 class="name">{{ personalInfo()?.fullName || 'YOUR NAME' }}</h1>
        <div class="contact-info">
          <span *ngIf="personalInfo()?.location">{{ personalInfo()?.location }}</span>
          <span *ngIf="personalInfo()?.phone">{{ personalInfo()?.phone }}</span>
          <span *ngIf="personalInfo()?.email">{{ personalInfo()?.email }}</span>
        </div>
      </header>

      <!-- Summary Section -->
      <section class="summary-section" *ngIf="personalInfo()?.summary">
        <h2 class="section-title">Summary</h2>
        <p class="summary-text">{{ personalInfo()?.summary }}</p>
      </section>

      <!-- Two Column Layout -->
      <div class="two-column-layout">
        <!-- Left Column -->
        <div class="left-column">
          <!-- Skills Section -->
          <section class="section" *ngIf="skills().length > 0">
            <h2 class="section-title">Skills</h2>
            <div class="skills-list">
              <div *ngFor="let skill of skillsByCategory()" class="skill-category">
                <div class="skill-items">
                  <span *ngFor="let s of skill.skills" class="skill-tag">{{ s.name }}</span>
                </div>
              </div>
            </div>
          </section>

          <!-- Education Section -->
          <section class="section" *ngIf="education().length > 0">
            <h2 class="section-title">Education and Training</h2>
            <div *ngFor="let edu of education()" class="entry">
              <div class="entry-header">
                <strong class="entry-title">{{ edu.degree }}</strong>
                <span class="entry-date">{{ formatYear(edu.endDate) }}</span>
              </div>
              <div class="entry-subtitle">
                {{ edu.institution }} & {{ edu.field }}
              </div>
              <div class="entry-location" *ngIf="edu.location">{{ edu.location }}</div>
            </div>
          </section>

          <!-- Languages Section -->
          <section class="section" *ngIf="hasLanguages()">
            <h2 class="section-title">Languages</h2>
            <div class="languages-grid">
              <div class="language-item">
                <span class="lang-name">English:</span>
                <span class="lang-level">C2</span>
              </div>
              <div class="language-item">
                <span class="lang-name">Bengali:</span>
                <span class="lang-level">B2</span>
              </div>
            </div>
          </section>
        </div>

        <!-- Right Column -->
        <div class="right-column">
          <!-- Experience Section -->
          <section class="section" *ngIf="experience().length > 0">
            <h2 class="section-title">Experience</h2>
            <div *ngFor="let exp of experience()" class="entry">
              <div class="entry-header">
                <strong class="entry-title">{{ exp.position }}</strong>
                <span class="entry-date">
                  {{ formatDate(exp.startDate) }} to {{ exp.current ? 'Current' : formatDate(exp.endDate) }}
                </span>
              </div>
              <div class="entry-subtitle">
                {{ exp.company }}
                <span *ngIf="exp.location"> - {{ exp.location }}</span>
              </div>
              <ul class="bullet-list" *ngIf="exp.description">
                <li *ngFor="let point of getDescriptionPoints(exp.description)">{{ point }}</li>
              </ul>
            </div>
          </section>

          <!-- Projects Section -->
          <section class="section" *ngIf="projects().length > 0">
            <h2 class="section-title">Projects</h2>
            <div *ngFor="let project of projects()" class="entry">
              <div class="entry-header">
                <strong class="entry-title">{{ project.name }}</strong>
                <span class="entry-date" *ngIf="project.startDate">
                  {{ formatDate(project.startDate) }} to {{ project.current ? 'Current' : formatDate(project.endDate) }}
                </span>
              </div>
              <p class="entry-desc" *ngIf="project.description">{{ project.description }}</p>
              <div class="tech-stack" *ngIf="project.technologies?.length > 0">
                <span *ngFor="let tech of project.technologies" class="tech-tag">{{ tech }}</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .professional-resume {
      width: 210mm;
      min-height: 297mm;
      padding: 20px 30px;
      background: white;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      font-size: 10px;
      line-height: 1.5;
      color: #333;
      box-sizing: border-box;

      * {
        page-break-inside: avoid;
        break-inside: avoid;
      }
    }

    /* Header */
    .resume-header {
      text-align: center;
      border-bottom: 2px solid var(--theme-primary, #DC143C);
      padding-bottom: 12px;
      margin-bottom: 20px;
    }

    .name {
      font-size: 24px;
      font-weight: 700;
      color: var(--theme-primary, #DC143C);
      margin: 0 0 8px 0;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .contact-info {
      display: flex;
      justify-content: center;
      gap: 15px;
      font-size: 9px;
      color: #666;
      flex-wrap: wrap;
    }

    .contact-info span {
      position: relative;
    }

    .contact-info span:not(:last-child)::after {
      content: '|';
      position: absolute;
      right: -8px;
      color: #ccc;
    }

    /* Summary */
    .summary-section {
      margin-bottom: 20px;
    }

    .summary-text {
      text-align: justify;
      hyphens: auto;
      margin: 0;
      line-height: 1.6;
    }

    /* Two Column Layout */
    .two-column-layout {
      display: grid;
      grid-template-columns: 35% 65%;
      gap: 25px;
    }

    /* Section Titles */
    .section-title {
      font-size: 13px;
      font-weight: 700;
      color: var(--theme-primary, #DC143C);
      margin: 0 0 10px 0;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      border-bottom: 1px solid #ddd;
      padding-bottom: 4px;
    }

    .section {
      margin-bottom: 18px;
    }

    /* Skills */
    .skills-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .skill-items {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
    }

    .skill-tag {
      display: inline-block;
      padding: 3px 8px;
      background: #f5f5f5;
      border-left: 2px solid var(--theme-primary, #DC143C);
      font-size: 9px;
      line-height: 1.4;
    }

    /* Entry Common Styles */
    .entry {
      margin-bottom: 12px;
      page-break-inside: avoid;
    }

    .entry-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 3px;
      gap: 10px;
    }

    .entry-title {
      font-size: 11px;
      font-weight: 600;
      color: #000;
    }

    .entry-date {
      font-size: 9px;
      color: #666;
      white-space: nowrap;
      flex-shrink: 0;
    }

    .entry-subtitle {
      font-size: 10px;
      color: #555;
      font-style: italic;
      margin-bottom: 4px;
    }

    .entry-location {
      font-size: 9px;
      color: #666;
      margin-bottom: 4px;
    }

    .entry-desc {
      text-align: justify;
      hyphens: auto;
      margin: 6px 0;
      line-height: 1.5;
    }

    /* Bullet Lists */
    .bullet-list {
      margin: 6px 0 0 15px;
      padding: 0;
    }

    .bullet-list li {
      text-align: justify;
      hyphens: auto;
      margin-bottom: 4px;
      line-height: 1.5;
    }

    /* Tech Stack */
    .tech-stack {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
      margin-top: 6px;
    }

    .tech-tag {
      padding: 2px 6px;
      background: #f0f0f0;
      border-radius: 3px;
      font-size: 8px;
      color: #666;
    }

    /* Languages */
    .languages-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }

    .language-item {
      display: flex;
      justify-content: space-between;
      padding: 4px 0;
      border-bottom: 1px solid #eee;
    }

    .lang-name {
      font-weight: 600;
      font-size: 9px;
    }

    .lang-level {
      color: var(--theme-primary, #DC143C);
      font-weight: 600;
      font-size: 9px;
    }

    /* Print Styles */
    @media print {
      .professional-resume {
        padding: 15px 25px;
        font-size: 9px;
      }

      .name {
        font-size: 22px;
      }

      .section-title {
        font-size: 12px;
      }
    }
  `]
})
export class ProfessionalTemplateComponent {
  private resumeStore = inject(ResumeStore);

  personalInfo = computed(() => this.resumeStore.personalInfo());
  experience = computed(() => this.resumeStore.experience());
  education = computed(() => this.resumeStore.education());
  skills = computed(() => this.resumeStore.skills());
  projects = computed(() => this.resumeStore.projects());

  skillsByCategory(): { category: string; skills: Skill[] }[] {
  const skills = this.skills();
  const grouped = skills.reduce((acc: any, skill: any) => {
    const category = skill.category || 'Other';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  return Object.entries(grouped).map(([category, skillsList]) => ({
    category,
    skills: skillsList as Skill[]
  }));
}

  getDescriptionPoints(description: string): string[] {
    if (!description) return [];
    return description.split('\n').filter(p => p.trim());
  }

  formatDate(date: Date | null): string {
    if (!date) return '';
    return new Date(date).toLocaleDateString('en-US', {
      month: '2-digit',
      year: 'numeric'
    });
  }

  formatYear(date: Date | null): string {
    if (!date) return '';
    return new Date(date).getFullYear().toString();
  }

  hasLanguages(): boolean {

    return true;
  }
}
