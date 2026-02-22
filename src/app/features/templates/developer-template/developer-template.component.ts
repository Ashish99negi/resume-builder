import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResumeStore } from '../../../core/store/resume.store.store';
import { Skill } from '../../../core/models/resume.model';

@Component({
  selector: 'app-developer-template',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="developer-resume">
      <!-- Bold Header with Dark Background -->
      <header class="resume-header">
        <h1 class="name">{{ personalInfo()?.fullName || 'YOUR NAME' }}</h1>
        <p class="location" *ngIf="personalInfo()?.location">
          {{ personalInfo()?.location }} | {{ personalInfo()?.phone }}
        </p>
        <div class="links">
          <a *ngIf="personalInfo()?.email" class="link">{{ personalInfo()?.email }}</a>
          <a *ngIf="personalInfo()?.github" class="link">{{ personalInfo()?.github }}</a>
          <a *ngIf="personalInfo()?.website" class="link">{{ getWebsiteLink() }}</a>
        </div>
      </header>

      <!-- Content Area -->
      <div class="content">
        <!-- Professional Summary -->
        <section class="section" *ngIf="personalInfo()?.summary">
          <h2 class="section-title">PROFESSIONAL SUMMARY</h2>
          <p class="summary-text">{{ personalInfo()?.summary }}</p>
        </section>

        <!-- Skills -->
        <section class="section" *ngIf="skills().length > 0">
          <h2 class="section-title">SKILLS</h2>
          <div class="skills-grid">
            <div *ngFor="let skillGroup of skillsByCategory()" class="skill-category">
              <strong class="category-name">{{ skillGroup.category }}:</strong>
              <span class="skill-list">
                <span *ngFor="let skill of skillGroup.skills; let last = last">
                  {{ skill.name }}<span *ngIf="!last">, </span>
                </span>
              </span>
            </div>
          </div>
        </section>

        <!-- Professional Experience -->
        <section class="section" *ngIf="experience().length > 0">
          <h2 class="section-title">PROFESSIONAL EXPERIENCE</h2>
          <div *ngFor="let exp of experience()" class="experience-entry">
            <div class="exp-header">
              <div class="exp-left">
                <strong class="exp-title">{{ exp.position }}</strong>
                <span class="exp-company"> - {{ exp.company }}</span>
              </div>
              <div class="exp-right">
                <span class="exp-date">
                  {{ formatMonth(exp.startDate) }} – {{ exp.current ? 'Present' : formatMonth(exp.endDate) }}
                </span>
                <span class="exp-location" *ngIf="exp.location">{{ exp.location }}</span>
              </div>
            </div>
            <ul class="exp-list" *ngIf="exp.description">
              <li *ngFor="let point of getDescriptionPoints(exp.description)">{{ point }}</li>
            </ul>
          </div>
        </section>

        <!-- Projects -->
        <section class="section" *ngIf="projects().length > 0">
          <h2 class="section-title">PROJECTS</h2>
          <div *ngFor="let project of projects()" class="project-entry">
            <div class="project-header">
              <strong class="project-title">{{ project.name }}</strong>
              <span class="project-date" *ngIf="project.startDate">
                {{ formatMonth(project.startDate) }} – {{ project.current ? 'Present' : formatMonth(project.endDate) }}
              </span>
            </div>
            <p class="project-desc" *ngIf="project.description">{{ project.description }}</p>
            <div class="project-tech" *ngIf="project.technologies?.length > 0">
              <strong>Technologies:</strong>
              <span *ngFor="let tech of project.technologies; let last = last">
                {{ tech }}<span *ngIf="!last">, </span>
              </span>
            </div>
          </div>
        </section>

        <!-- Education -->
        <section class="section" *ngIf="education().length > 0">
          <h2 class="section-title">EDUCATION</h2>
          <div *ngFor="let edu of education()" class="edu-entry">
            <div class="edu-header">
              <div class="edu-left">
                <strong class="edu-degree">{{ edu.degree }}</strong>
                <span class="edu-field"> in {{ edu.field }}</span>
              </div>
              <div class="edu-right">
                <span class="edu-date">{{ formatMonth(edu.endDate) }}</span>
              </div>
            </div>
            <div class="edu-school">{{ edu.institution }}</div>
            <div class="edu-details" *ngIf="edu.gpa">GPA: {{ edu.gpa }}</div>
          </div>
        </section>
      </div>
    </div>
  `,
  styles: [`
    .developer-resume {
      width: 210mm;
      min-height: 297mm;
      background: white;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      font-size: 10px;
      line-height: 1.5;
      color: #1a1a1a;
      box-sizing: border-box;

      * {
        page-break-inside: avoid;
        break-inside: avoid;
      }
    }

    /* Bold Header */
    .resume-header {
      background: #1a1a1a;
      color: white;
      padding: 30px 40px;
      text-align: center;
    }

    .name {
      font-size: 32px;
      font-weight: 700;
      margin: 0 0 8px 0;
      letter-spacing: 1px;
    }

    .location {
      font-size: 11px;
      margin: 0 0 10px 0;
      opacity: 0.9;
    }

    .links {
      display: flex;
      justify-content: center;
      gap: 20px;
      flex-wrap: wrap;
      font-size: 10px;
    }

    .link {
      color: var(--theme-primary, #60A5FA);
      text-decoration: none;
      font-weight: 500;
    }

    /* Content Area */
    .content {
      padding: 25px 40px;
    }

    /* Section Styles */
    .section {
      margin-bottom: 20px;
    }

    .section-title {
      font-size: 13px;
      font-weight: 700;
      color: #1a1a1a;
      margin: 0 0 12px 0;
      letter-spacing: 1px;
      border-bottom: 2px solid var(--theme-primary, #3B82F6);
      padding-bottom: 4px;
    }

    /* Summary */
    .summary-text {
      text-align: justify;
      hyphens: auto;
      line-height: 1.6;
      margin: 0;
      color: #333;
    }

    /* Skills Grid */
    .skills-grid {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .skill-category {
      display: flex;
      gap: 8px;
      line-height: 1.6;
    }

    .category-name {
      font-size: 10px;
      font-weight: 600;
      color: var(--theme-primary, #3B82F6);
      min-width: 100px;
      flex-shrink: 0;
    }

    .skill-list {
      font-size: 10px;
      color: #333;
    }

    /* Experience Entries */
    .experience-entry {
      margin-bottom: 16px;
      page-break-inside: avoid;
    }

    .exp-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 6px;
      gap: 15px;
    }

    .exp-left {
      flex: 1;
    }

    .exp-right {
      text-align: right;
      flex-shrink: 0;
    }

    .exp-title {
      font-size: 11px;
      font-weight: 700;
      color: #1a1a1a;
    }

    .exp-company {
      font-size: 11px;
      font-weight: 400;
      color: #555;
    }

    .exp-date {
      font-size: 9px;
      color: #666;
      display: block;
      margin-bottom: 2px;
    }

    .exp-location {
      font-size: 9px;
      color: #888;
      display: block;
    }

    .exp-list {
      margin: 6px 0 0 18px;
      padding: 0;
    }

    .exp-list li {
      text-align: justify;
      hyphens: auto;
      margin-bottom: 4px;
      line-height: 1.5;
      color: #444;
    }

    /* Project Entries */
    .project-entry {
      margin-bottom: 14px;
      page-break-inside: avoid;
    }

    .project-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 4px;
      gap: 10px;
    }

    .project-title {
      font-size: 11px;
      font-weight: 600;
      color: #1a1a1a;
    }

    .project-date {
      font-size: 9px;
      color: #666;
      white-space: nowrap;
    }

    .project-desc {
      text-align: justify;
      hyphens: auto;
      margin: 4px 0;
      line-height: 1.5;
      color: #444;
    }

    .project-tech {
      font-size: 9px;
      color: #666;
      margin-top: 4px;
      line-height: 1.6;
    }

    .project-tech strong {
      color: #333;
      font-weight: 600;
    }

    /* Education Entries */
    .edu-entry {
      margin-bottom: 12px;
    }

    .edu-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 4px;
      gap: 10px;
    }

    .edu-degree {
      font-size: 11px;
      font-weight: 600;
      color: #1a1a1a;
    }

    .edu-field {
      font-size: 11px;
      color: #555;
    }

    .edu-date {
      font-size: 9px;
      color: #666;
    }

    .edu-school {
      font-size: 10px;
      color: #555;
      margin-bottom: 2px;
    }

    .edu-details {
      font-size: 9px;
      color: #666;
    }

    /* Print Styles */
    @media print {
      .developer-resume {
        font-size: 9px;
      }

      .resume-header {
        padding: 25px 35px;
      }

      .name {
        font-size: 28px;
      }

      .content {
        padding: 20px 35px;
      }

      .section-title {
        font-size: 12px;
      }
    }
  `]
})
export class DeveloperTemplateComponent {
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

  formatMonth(date: Date | null): string {
    if (!date) return '';
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric'
    });
  }

  getWebsiteLink(): string {
    const website = this.personalInfo()?.website || '';
    return website.replace(/^https?:\/\//, '');
  }
}
