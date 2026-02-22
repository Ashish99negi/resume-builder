import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResumeStore } from '../../../core/store/resume.store.store';

@Component({
  selector: 'app-timeline-template',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="timeline-resume">
      <!-- Header -->
      <header class="header">
        <div class="header-content">
          <h1 class="name">{{ personalInfo()?.fullName || 'YOUR NAME' }}</h1>
          <p class="title" *ngIf="personalInfo()?.title">{{ personalInfo()?.title }}</p>
          <div class="contact-grid">
            <div class="contact-item" *ngIf="personalInfo()?.email">
              <span class="contact-icon">✉</span>
              {{ personalInfo()?.email }}
            </div>
            <div class="contact-item" *ngIf="personalInfo()?.phone">
              <span class="contact-icon">☎</span>
              {{ personalInfo()?.phone }}
            </div>
            <div class="contact-item" *ngIf="personalInfo()?.location">
              <span class="contact-icon">📍</span>
              {{ personalInfo()?.location }}
            </div>
            <div class="contact-item" *ngIf="personalInfo()?.linkedin">
              <span class="contact-icon">🔗</span>
              LinkedIn
            </div>
          </div>
        </div>
      </header>

      <!-- Content -->
      <div class="content">
        <!-- Summary -->
        <section class="section summary-section" *ngIf="personalInfo()?.summary">
          <h2 class="section-title">
            <span class="title-icon">👤</span>
            About Me
          </h2>
          <p class="summary">{{ personalInfo()?.summary }}</p>
        </section>

        <!-- Skills as Bars -->
        <section class="section" *ngIf="skills().length > 0">
          <h2 class="section-title">
            <span class="title-icon">⚡</span>
            Skills & Expertise
          </h2>
          <div class="skills-bars">
            <div *ngFor="let skill of topSkills()" class="skill-bar">
              <div class="skill-info">
                <span class="skill-name">{{ skill.name }}</span>
                <span class="skill-level">{{ getLevelText(skill.level) }}</span>
              </div>
              <div class="progress-bar">
                <div class="progress" [style.width.%]="getLevelPercentage(skill.level)"></div>
              </div>
            </div>
          </div>
          <div class="all-skills">
            <span *ngFor="let skill of skills(); let last = last" class="skill-chip">
              {{ skill.name }}<span *ngIf="!last">, </span>
            </span>
          </div>
        </section>

        <!-- Experience Timeline -->
        <section class="section" *ngIf="experience().length > 0">
          <h2 class="section-title">
            <span class="title-icon">💼</span>
            Professional Journey
          </h2>
          <div class="timeline">
            <div *ngFor="let exp of experience(); let first = first" class="timeline-item" [class.first]="first">
              <div class="timeline-marker"></div>
              <div class="timeline-content">
                <div class="timeline-header">
                  <h3 class="timeline-title">{{ exp.position }}</h3>
                  <span class="timeline-date">
                    {{ formatDate(exp.startDate) }} - {{ exp.current ? 'Present' : formatDate(exp.endDate) }}
                  </span>
                </div>
                <div class="timeline-company">{{ exp.company }}</div>
                <ul class="timeline-list" *ngIf="exp.description">
                  <li *ngFor="let point of getDescriptionPoints(exp.description)">{{ point }}</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <!-- Projects -->
        <section class="section" *ngIf="projects().length > 0">
          <h2 class="section-title">
            <span class="title-icon">🚀</span>
            Featured Projects
          </h2>
          <div class="projects-grid">
            <div *ngFor="let project of projects()" class="project-card">
              <h3 class="project-title">{{ project.name }}</h3>
              <p class="project-desc" *ngIf="project.description">{{ project.description }}</p>
              <div class="project-tech" *ngIf="project.technologies?.length > 0">
                <span *ngFor="let tech of project.technologies" class="tech-badge">{{ tech }}</span>
              </div>
            </div>
          </div>
        </section>

        <!-- Education Timeline -->
        <section class="section" *ngIf="education().length > 0">
          <h2 class="section-title">
            <span class="title-icon">🎓</span>
            Education
          </h2>
          <div class="timeline timeline-education">
            <div *ngFor="let edu of education()" class="timeline-item">
              <div class="timeline-marker edu-marker"></div>
              <div class="timeline-content">
                <div class="timeline-header">
                  <h3 class="timeline-title">{{ edu.degree }}</h3>
                  <span class="timeline-date">{{ formatYear(edu.endDate) }}</span>
                </div>
                <div class="timeline-company">{{ edu.institution }}</div>
                <div class="edu-details" *ngIf="edu.field">Major: {{ edu.field }}</div>
                <div class="edu-details" *ngIf="edu.gpa">GPA: {{ edu.gpa }}</div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  `,
  styles: [`
    .timeline-resume {
      width: 210mm;
      min-height: 297mm;
      background: white;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      font-size: 10px;
      line-height: 1.5;
      color: #2c3e50;
      box-sizing: border-box;

      * {
        page-break-inside: avoid;
        break-inside: avoid;
      }
    }

    /* Header */
    .header {
      background: linear-gradient(135deg, var(--theme-primary, #667eea) 0%, var(--theme-secondary, #764ba2) 100%);
      color: white;
      padding: 35px 40px;
    }

    .header-content {
      max-width: 100%;
    }

    .name {
      font-size: 32px;
      font-weight: 700;
      margin: 0 0 5px 0;
      letter-spacing: 0.5px;
    }

    .title {
      font-size: 14px;
      margin: 0 0 20px 0;
      opacity: 0.95;
      font-weight: 500;
    }

    .contact-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 8px;
      font-size: 9px;
    }

    .contact-item {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .contact-icon {
      font-size: 11px;
    }

    /* Content */
    .content {
      padding: 30px 40px;
    }

    /* Section */
    .section {
      margin-bottom: 25px;
      page-break-inside: avoid;
    }

    .section-title {
      font-size: 16px;
      font-weight: 700;
      color: var(--theme-primary, #667eea);
      margin: 0 0 15px 0;
      display: flex;
      align-items: center;
      gap: 10px;
      padding-bottom: 8px;
      border-bottom: 2px solid #e0e0e0;
    }

    .title-icon {
      font-size: 18px;
    }

    /* Summary */
    .summary {
      text-align: justify;
      hyphens: auto;
      line-height: 1.6;
      margin: 0;
      color: #555;
    }

    /* Skills Bars */
    .skills-bars {
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin-bottom: 15px;
    }

    .skill-bar {
      page-break-inside: avoid;
    }

    .skill-info {
      display: flex;
      justify-content: space-between;
      margin-bottom: 4px;
      font-size: 9px;
    }

    .skill-name {
      font-weight: 600;
      color: #2c3e50;
    }

    .skill-level {
      color: #666;
      font-size: 8px;
    }

    .progress-bar {
      height: 8px;
      background: #e0e0e0;
      border-radius: 4px;
      overflow: hidden;
    }

    .progress {
      height: 100%;
      background: linear-gradient(90deg, var(--theme-primary, #667eea), var(--theme-secondary, #764ba2));
      border-radius: 4px;
      transition: width 0.3s ease;
    }

    .all-skills {
      font-size: 8px;
      color: #666;
      line-height: 1.6;
    }

    .skill-chip {
      display: inline;
    }

    /* Timeline */
    .timeline {
      position: relative;
      padding-left: 30px;
    }

    .timeline::before {
      content: '';
      position: absolute;
      left: 9px;
      top: 10px;
      bottom: 0;
      width: 2px;
      background: linear-gradient(180deg, var(--theme-primary, #667eea), var(--theme-secondary, #764ba2));
    }

    .timeline-item {
      position: relative;
      margin-bottom: 20px;
      page-break-inside: avoid;
    }

    .timeline-item.first .timeline-marker {
      background: var(--theme-primary, #667eea);
      width: 12px;
      height: 12px;
    }

    .timeline-marker {
      position: absolute;
      left: -26px;
      top: 5px;
      width: 10px;
      height: 10px;
      background: white;
      border: 2px solid var(--theme-primary, #667eea);
      border-radius: 50%;
      z-index: 1;
    }

    .edu-marker {
      border-color: var(--theme-secondary, #764ba2);
    }

    .timeline-content {
      background: #f8f9fa;
      padding: 12px 15px;
      border-radius: 6px;
      border-left: 3px solid var(--theme-primary, #667eea);
    }

    .timeline-education .timeline-content {
      border-left-color: var(--theme-secondary, #764ba2);
    }

    .timeline-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 4px;
      gap: 10px;
    }

    .timeline-title {
      font-size: 11px;
      font-weight: 700;
      color: #1a1a1a;
      margin: 0;
    }

    .timeline-date {
      font-size: 8px;
      color: #666;
      white-space: nowrap;
      flex-shrink: 0;
    }

    .timeline-company {
      font-size: 10px;
      color: var(--theme-primary, #667eea);
      font-weight: 600;
      margin-bottom: 6px;
    }

    .timeline-list {
      margin: 6px 0 0 15px;
      padding: 0;
    }

    .timeline-list li {
      text-align: justify;
      hyphens: auto;
      margin-bottom: 4px;
      line-height: 1.5;
      color: #555;
      font-size: 9px;
    }

    .edu-details {
      font-size: 9px;
      color: #666;
      margin-top: 3px;
    }

    /* Projects Grid */
    .projects-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 15px;
    }

    .project-card {
      background: #f8f9fa;
      padding: 15px;
      border-radius: 8px;
      border-left: 4px solid var(--theme-primary, #667eea);
      page-break-inside: avoid;
    }

    .project-title {
      font-size: 11px;
      font-weight: 700;
      color: #1a1a1a;
      margin: 0 0 6px 0;
    }

    .project-desc {
      text-align: justify;
      hyphens: auto;
      margin: 0 0 8px 0;
      line-height: 1.5;
      color: #555;
      font-size: 9px;
    }

    .project-tech {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
    }

    .tech-badge {
      padding: 3px 8px;
      background: white;
      border: 1px solid var(--theme-primary, #667eea);
      color: var(--theme-primary, #667eea);
      border-radius: 12px;
      font-size: 7px;
      font-weight: 600;
    }

    /* Print Styles */
    @media print {
      .timeline-resume {
        font-size: 9px;
      }

      .header {
        padding: 30px 35px;
      }

      .name {
        font-size: 28px;
      }

      .content {
        padding: 25px 35px;
      }

      .section-title {
        font-size: 14px;
      }
    }
  `]
})
export class TimelineTemplateComponent {
  private resumeStore = inject(ResumeStore);

  personalInfo = computed(() => this.resumeStore.personalInfo());
  experience = computed(() => this.resumeStore.experience());
  education = computed(() => this.resumeStore.education());
  skills = computed(() => this.resumeStore.skills());
  projects = computed(() => this.resumeStore.projects());

  topSkills() {
    return this.skills().slice(0, 8);
  }

  getDescriptionPoints(description: string): string[] {
    if (!description) return [];
    return description.split('\n').filter(p => p.trim());
  }

  formatDate(date: Date | null): string {
    if (!date) return '';
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric'
    });
  }

  formatYear(date: Date | null): string {
    if (!date) return '';
    return new Date(date).getFullYear().toString();
  }

  getLevelText(level: string): string {
    const levels: Record<string, string> = {
      beginner: 'Beginner',
      intermediate: 'Intermediate',
      advanced: 'Advanced',
      expert: 'Expert'
    };
    return levels[level] || 'Intermediate';
  }

  getLevelPercentage(level: string): number {
    const percentages: Record<string, number> = {
      beginner: 40,
      intermediate: 60,
      advanced: 80,
      expert: 95
    };
    return percentages[level] || 60;
  }
}
