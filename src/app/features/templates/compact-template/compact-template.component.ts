import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResumeStore } from '../../../core/store/resume.store.store';
import { Skill } from '../../../core/models/resume.model';

@Component({
  selector: 'app-compact-template',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="compact-resume">
      <!-- Header -->
      <header class="header">
        <h1 class="name">{{ personalInfo()?.fullName || 'YOUR NAME' }}</h1>
        <div class="contact-bar">
          <span *ngIf="personalInfo()?.email">{{ personalInfo()?.email }}</span>
          <span *ngIf="personalInfo()?.phone">{{ personalInfo()?.phone }}</span>
          <span *ngIf="personalInfo()?.location">{{ personalInfo()?.location }}</span>
          <span *ngIf="personalInfo()?.linkedin">LinkedIn</span>
          <span *ngIf="personalInfo()?.github">GitHub</span>
        </div>
      </header>

      <!-- Two Column Layout -->
      <div class="two-columns">
        <!-- Sidebar -->
        <aside class="sidebar">
          <!-- Skills -->
          <section class="sidebar-section" *ngIf="skills().length > 0">
            <h2 class="sidebar-title">SKILLS</h2>
            <div class="skills-list">
              <div *ngFor="let skillGroup of skillsByCategory()">
                <div class="skill-category">{{ skillGroup.category }}</div>
                <ul class="skill-items">
                  <li *ngFor="let skill of skillGroup.skills">{{ skill.name }}</li>
                </ul>
              </div>
            </div>
          </section>

          <!-- Education -->
          <section class="sidebar-section" *ngIf="education().length > 0">
            <h2 class="sidebar-title">EDUCATION</h2>
            <div *ngFor="let edu of education()" class="sidebar-entry">
              <div class="sidebar-date">{{ formatYear(edu.endDate) }}</div>
              <div class="sidebar-item-title">{{ edu.degree }}</div>
              <div class="sidebar-item-subtitle">{{ edu.institution }}</div>
              <div class="sidebar-item-detail" *ngIf="edu.field">{{ edu.field }}</div>
            </div>
          </section>

          <!-- Languages -->
          <section class="sidebar-section">
            <h2 class="sidebar-title">LANGUAGES</h2>
            <div class="language-item">
              <span class="lang-name">English</span>
              <span class="lang-dots">
                <span class="dot filled"></span>
                <span class="dot filled"></span>
                <span class="dot filled"></span>
                <span class="dot filled"></span>
                <span class="dot filled"></span>
              </span>
            </div>
            <div class="language-item">
              <span class="lang-name">Spanish</span>
              <span class="lang-dots">
                <span class="dot filled"></span>
                <span class="dot filled"></span>
                <span class="dot filled"></span>
                <span class="dot"></span>
                <span class="dot"></span>
              </span>
            </div>
          </section>

          <!-- Links -->
          <section class="sidebar-section" *ngIf="personalInfo()?.github || personalInfo()?.linkedin">
            <h2 class="sidebar-title">LINKS</h2>
            <div class="links-list">
              <div *ngIf="personalInfo()?.github" class="link-item">GitHub</div>
              <div *ngIf="personalInfo()?.linkedin" class="link-item">LinkedIn</div>
              <div *ngIf="personalInfo()?.website" class="link-item">Portfolio</div>
            </div>
          </section>
        </aside>

        <!-- Main Content -->
        <main class="main-content">
          <!-- Professional Summary -->
          <section class="content-section" *ngIf="personalInfo()?.summary">
            <h2 class="content-title">PROFESSIONAL SUMMARY</h2>
            <p class="summary">{{ personalInfo()?.summary }}</p>
          </section>

          <!-- Experience -->
          <section class="content-section" *ngIf="experience().length > 0">
            <h2 class="content-title">WORK EXPERIENCE</h2>
            <div *ngFor="let exp of experience()" class="entry">
              <div class="entry-header">
                <div class="entry-left">
                  <h3 class="entry-title">{{ exp.position }}</h3>
                  <div class="entry-company">{{ exp.company }}</div>
                </div>
                <div class="entry-right">
                  <div class="entry-date">
                    {{ formatDate(exp.startDate) }} - {{ exp.current ? 'Present' : formatDate(exp.endDate) }}
                  </div>
                  <div class="entry-location" *ngIf="exp.location">{{ exp.location }}</div>
                </div>
              </div>
              <ul class="entry-list" *ngIf="exp.description">
                <li *ngFor="let point of getDescriptionPoints(exp.description)">{{ point }}</li>
              </ul>
            </div>
          </section>

          <!-- Projects -->
          <section class="content-section" *ngIf="projects().length > 0">
            <h2 class="content-title">KEY PROJECTS</h2>
            <div *ngFor="let project of projects()" class="entry">
              <h3 class="entry-title">{{ project.name }}</h3>
              <p class="project-desc" *ngIf="project.description">{{ project.description }}</p>
              <div class="tech-tags" *ngIf="project.technologies?.length > 0">
                <span *ngFor="let tech of project.technologies" class="tech-tag">{{ tech }}</span>
              </div>
            </div>
          </section>

          <!-- Certifications -->
          <section class="content-section" *ngIf="certifications().length > 0">
            <h2 class="content-title">CERTIFICATIONS</h2>
            <div *ngFor="let cert of certifications()" class="cert-entry">
              <strong>{{ cert.name }}</strong> - {{ cert.issuer }}
              <span *ngIf="cert.issueDate"> ({{ formatYear(cert.issueDate) }})</span>
            </div>
          </section>
        </main>
      </div>
    </div>
  `,
  styles: [`
    .compact-resume {
      width: 210mm;
      min-height: 297mm;
      background: white;
      font-family: 'Calibri', 'Arial', sans-serif;
      font-size: 9px;
      line-height: 1.4;
      color: #2c3e50;
      box-sizing: border-box;

      * {
        page-break-inside: avoid;
        break-inside: avoid;
      }
    }

    /* Header */
    .header {
      background: var(--theme-primary, #2C3E50);
      color: white;
      padding: 20px 30px;
      text-align: center;
    }

    .name {
      font-size: 26px;
      font-weight: 700;
      margin: 0 0 10px 0;
      letter-spacing: 2px;
    }

    .contact-bar {
      display: flex;
      justify-content: center;
      gap: 15px;
      font-size: 8px;
      flex-wrap: wrap;
    }

    .contact-bar span {
      position: relative;
    }

    .contact-bar span:not(:last-child)::after {
      content: '•';
      position: absolute;
      right: -9px;
    }

    /* Two Column Layout */
    .two-columns {
      display: grid;
      grid-template-columns: 35% 65%;
      gap: 0;
    }

    /* Sidebar */
    .sidebar {
      background: #f8f9fa;
      padding: 20px 20px;
      border-right: 1px solid #e0e0e0;
    }

    .sidebar-section {
      margin-bottom: 18px;
      page-break-inside: avoid;
    }

    .sidebar-title {
      font-size: 11px;
      font-weight: 700;
      color: var(--theme-primary, #2C3E50);
      margin: 0 0 10px 0;
      letter-spacing: 0.5px;
      border-bottom: 2px solid var(--theme-primary, #2C3E50);
      padding-bottom: 4px;
    }

    /* Skills */
    .skills-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .skill-category {
      font-size: 9px;
      font-weight: 600;
      color: var(--theme-primary, #2C3E50);
      margin-bottom: 4px;
    }

    .skill-items {
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .skill-items li {
      padding: 2px 0 2px 10px;
      position: relative;
      font-size: 8px;
      line-height: 1.5;
    }

    .skill-items li::before {
      content: '▪';
      position: absolute;
      left: 0;
      color: var(--theme-primary, #2C3E50);
    }

    /* Sidebar Entries */
    .sidebar-entry {
      margin-bottom: 12px;
    }

    .sidebar-date {
      font-size: 8px;
      color: var(--theme-primary, #2C3E50);
      font-weight: 600;
      margin-bottom: 2px;
    }

    .sidebar-item-title {
      font-size: 9px;
      font-weight: 600;
      margin-bottom: 2px;
    }

    .sidebar-item-subtitle {
      font-size: 8px;
      color: #555;
      margin-bottom: 2px;
    }

    .sidebar-item-detail {
      font-size: 8px;
      color: #666;
    }

    /* Languages */
    .language-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 8px;
    }

    .lang-name {
      font-size: 9px;
      font-weight: 500;
    }

    .lang-dots {
      display: flex;
      gap: 3px;
    }

    .dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #ddd;
    }

    .dot.filled {
      background: var(--theme-primary, #2C3E50);
    }

    /* Links */
    .links-list {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .link-item {
      font-size: 8px;
      color: var(--theme-primary, #2C3E50);
      padding-left: 10px;
      position: relative;
    }

    .link-item::before {
      content: '→';
      position: absolute;
      left: 0;
    }

    /* Main Content */
    .main-content {
      padding: 20px 25px;
    }

    .content-section {
      margin-bottom: 18px;
    }

    .content-title {
      font-size: 12px;
      font-weight: 700;
      color: var(--theme-primary, #2C3E50);
      margin: 0 0 10px 0;
      letter-spacing: 0.5px;
      border-bottom: 2px solid var(--theme-primary, #2C3E50);
      padding-bottom: 4px;
    }

    /* Summary */
    .summary {
      text-align: justify;
      hyphens: auto;
      line-height: 1.5;
      margin: 0;
      color: #444;
    }

    /* Entries */
    .entry {
      margin-bottom: 14px;
      page-break-inside: avoid;
    }

    .entry-header {
      display: flex;
      justify-content: space-between;
      margin-bottom: 6px;
      gap: 15px;
    }

    .entry-left {
      flex: 1;
    }

    .entry-right {
      text-align: right;
      flex-shrink: 0;
    }

    .entry-title {
      font-size: 10px;
      font-weight: 700;
      color: #1a1a1a;
      margin: 0 0 3px 0;
    }

    .entry-company {
      font-size: 9px;
      color: #555;
      font-weight: 600;
    }

    .entry-date {
      font-size: 8px;
      color: #666;
      margin-bottom: 2px;
    }

    .entry-location {
      font-size: 8px;
      color: #888;
    }

    .entry-list {
      margin: 6px 0 0 15px;
      padding: 0;
    }

    .entry-list li {
      text-align: justify;
      hyphens: auto;
      margin-bottom: 3px;
      line-height: 1.5;
      color: #444;
    }

    /* Projects */
    .project-desc {
      text-align: justify;
      hyphens: auto;
      margin: 4px 0;
      line-height: 1.5;
      color: #444;
    }

    .tech-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      margin-top: 6px;
    }

    .tech-tag {
      padding: 2px 6px;
      background: #e8f4f8;
      color: var(--theme-primary, #2C3E50);
      border-radius: 3px;
      font-size: 7px;
      font-weight: 500;
    }

    /* Certifications */
    .cert-entry {
      margin-bottom: 8px;
      font-size: 9px;
      line-height: 1.5;
    }

    .cert-entry strong {
      color: #1a1a1a;
    }

    /* Print Styles */
    @media print {
      .compact-resume {
        font-size: 8.5px;
      }

      .header {
        padding: 18px 25px;
      }

      .name {
        font-size: 24px;
      }

      .sidebar,
      .main-content {
        padding: 18px 22px;
      }
    }
  `]
})
export class CompactTemplateComponent {
  private resumeStore = inject(ResumeStore);

  personalInfo = computed(() => this.resumeStore.personalInfo());
  experience = computed(() => this.resumeStore.experience());
  education = computed(() => this.resumeStore.education());
  skills = computed(() => this.resumeStore.skills());
  projects = computed(() => this.resumeStore.projects());
  certifications = computed(() => this.resumeStore.certifications());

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
      month: 'short',
      year: 'numeric'
    });
  }

  formatYear(date: Date | null): string {
    if (!date) return '';
    return new Date(date).getFullYear().toString();
  }
}
