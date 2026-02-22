import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResumeStore } from '../../../core/store/resume.store.store';
import { Skill } from '../../../core/models/resume.model';

@Component({
  selector: 'app-executive-template',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="executive-resume">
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

      <!-- Main Content -->
      <div class="main-content">
        <!-- Left Side: Experience & Projects -->
        <div class="left-side">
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
              <strong class="entry-title">{{ project.name }}</strong>
              <p class="entry-desc" *ngIf="project.description">{{ project.description }}</p>
              <div class="tech-stack" *ngIf="project.technologies?.length > 0">
                <strong>Technologies:</strong>
                <span *ngFor="let tech of project.technologies; let last = last">
                  {{ tech }}<span *ngIf="!last">, </span>
                </span>
              </div>
            </div>
          </section>
        </div>

        <!-- Right Side: Skills & Education -->
        <div class="right-side">
          <!-- Skills Section -->
          <section class="section" *ngIf="skills().length > 0">
            <h2 class="section-title">Skills</h2>
            <div class="skills-list">
              <div *ngFor="let skillGroup of skillsByCategory()" class="skill-group">
                <ul class="skill-items">
                  <li *ngFor="let skill of skillGroup.skills">{{ skill.name }}</li>
                </ul>
              </div>
            </div>
          </section>

          <!-- Education Section -->
          <section class="section" *ngIf="education().length > 0">
            <h2 class="section-title">Education and Training</h2>
            <div *ngFor="let edu of education()" class="entry">
              <strong class="entry-title">{{ edu.degree }}</strong>
              <div class="entry-subtitle">
                {{ edu.institution }} & {{ edu.field }}
              </div>
              <div class="entry-date" *ngIf="edu.endDate">
                {{ personalInfo()?.location || 'Location' }}, {{ formatYear(edu.endDate) }}
              </div>
            </div>
          </section>

          <!-- Languages Section -->
          <section class="section languages-section">
            <h2 class="section-title">Languages</h2>
            <div class="language-bars">
              <div class="language-item">
                <div class="lang-header">
                  <span class="lang-name">English:</span>
                  <span class="lang-level">C2</span>
                </div>
                <div class="progress-bar">
                  <div class="progress-fill" style="width: 95%"></div>
                </div>
              </div>
              <div class="language-item">
                <div class="lang-header">
                  <span class="lang-name">Bengali:</span>
                  <span class="lang-level">B2</span>
                </div>
                <div class="progress-bar">
                  <div class="progress-fill" style="width: 70%"></div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .executive-resume {
      width: 210mm;
      min-height: 297mm;
      padding: 25px 35px;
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
      padding-bottom: 15px;
      margin-bottom: 20px;
      border-bottom: 3px solid var(--theme-primary, #3B82F6);
    }

    .name {
      font-size: 26px;
      font-weight: 700;
      color: var(--theme-primary, #3B82F6);
      margin: 0 0 10px 0;
      text-transform: uppercase;
      letter-spacing: 2px;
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
      margin-bottom: 22px;
    }

    .summary-text {
      text-align: justify;
      hyphens: auto;
      margin: 0;
      line-height: 1.6;
      color: #555;
    }

    /* Main Content Layout */
    .main-content {
      display: grid;
      grid-template-columns: 60% 40%;
      gap: 30px;
    }

    /* Section Titles */
    .section-title {
      font-size: 14px;
      font-weight: 700;
      color: var(--theme-primary, #3B82F6);
      margin: 0 0 12px 0;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      position: relative;
      padding-bottom: 6px;
    }

    .section-title::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 40px;
      height: 2px;
      background: var(--theme-primary, #3B82F6);
    }

    .section {
      margin-bottom: 20px;
    }

    /* Entry Styles */
    .entry {
      margin-bottom: 14px;
      page-break-inside: avoid;
    }

    .entry-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 4px;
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
      margin-bottom: 6px;
    }

    .entry-desc {
      text-align: justify;
      hyphens: auto;
      margin: 6px 0;
      line-height: 1.5;
      color: #555;
    }

    /* Bullet Lists */
    .bullet-list {
      margin: 6px 0 0 18px;
      padding: 0;
    }

    .bullet-list li {
      text-align: justify;
      hyphens: auto;
      margin-bottom: 4px;
      line-height: 1.5;
      color: #555;
    }

    /* Tech Stack */
    .tech-stack {
      font-size: 9px;
      color: #666;
      margin-top: 6px;
      line-height: 1.6;
    }

    .tech-stack strong {
      color: #333;
    }

    /* Skills */
    .skills-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .skill-items {
      list-style: none;
      margin: 0;
      padding: 0;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 6px;
    }

    .skill-items li {
      padding-left: 12px;
      position: relative;
      font-size: 9px;
      line-height: 1.6;
    }

    .skill-items li::before {
      content: '•';
      position: absolute;
      left: 0;
      color: var(--theme-primary, #3B82F6);
      font-weight: bold;
    }

    /* Languages */
    .languages-section {
      margin-top: 20px;
    }

    .language-bars {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .language-item {
      margin-bottom: 0;
    }

    .lang-header {
      display: flex;
      justify-content: space-between;
      margin-bottom: 4px;
      font-size: 9px;
    }

    .lang-name {
      font-weight: 600;
      color: #333;
    }

    .lang-level {
      color: var(--theme-primary, #3B82F6);
      font-weight: 600;
    }

    .progress-bar {
      height: 6px;
      background: #e5e7eb;
      border-radius: 3px;
      overflow: hidden;
    }

    .progress-fill {
      height: 100%;
      background: linear-gradient(90deg, var(--theme-primary, #3B82F6), var(--theme-secondary, #2563EB));
      border-radius: 3px;
      transition: width 0.3s ease;
    }

    /* Print Styles */
    @media print {
      .executive-resume {
        padding: 20px 30px;
        font-size: 9px;
      }

      .name {
        font-size: 24px;
      }

      .section-title {
        font-size: 13px;
      }
    }
  `]
})
export class ExecutiveTemplateComponent {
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
}
