import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Resume } from '../models/resume.model';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private readonly STORAGE_KEY = 'resume_builder_data';
  private readonly VERSION_KEY = 'resume_builder_version';
  private readonly CURRENT_VERSION = '1.0.0';
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  constructor() {
    this.checkVersion();
  }

  saveResume(resume: Resume): boolean {
    if (!this.isBrowser) return false;
    try {
      const data = JSON.stringify(resume);
      localStorage.setItem(this.STORAGE_KEY, data);
      localStorage.setItem(this.VERSION_KEY, this.CURRENT_VERSION);
      return true;
    } catch (error) {
      console.error('Error saving resume to localStorage:', error);
      return false;
    }
  }

  loadResume(): Resume | null {
    if (!this.isBrowser) return null;
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      if (!data) {
        return null;
      }

      const resume = JSON.parse(data) as Resume;

      return this.deserializeDates(resume);
    } catch (error) {
      console.error('Error loading resume from localStorage:', error);
      return null;
    }
  }

  clearResume(): boolean {
    if (!this.isBrowser) return false;
    try {
      localStorage.removeItem(this.STORAGE_KEY);
      return true;
    } catch (error) {
      console.error('Error clearing resume from localStorage:', error);
      return false;
    }
  }

  hasResumeData(): boolean {
    if (!this.isBrowser) return false;
    return localStorage.getItem(this.STORAGE_KEY) !== null;
  }

  getLastSavedTime(): Date | null {
    if (!this.isBrowser) return null;
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      if (!data) {
        return null;
      }
      return new Date();
    } catch (error) {
      return null;
    }
  }

  exportToFile(resume: Resume, filename: string = 'my-resume.json'): void {
    try {
      const data = JSON.stringify(resume, null, 2);
      const blob = new Blob([data], { type: 'application/json' });
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.click();

      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error exporting resume to file:', error);
    }
  }

  importFromFile(file: File): Promise<Resume> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = (e) => {
        try {
          const data = e.target?.result as string;
          const resume = JSON.parse(data) as Resume;
          const deserializedResume = this.deserializeDates(resume);
          resolve(deserializedResume);
        } catch (error) {
          reject(new Error('Invalid resume file format'));
        }
      };

      reader.onerror = () => {
        reject(new Error('Error reading file'));
      };

      reader.readAsText(file);
    });
  }

  private deserializeDates(resume: Resume): Resume {

    resume.experience = resume.experience.map(exp => ({
      ...exp,
      startDate: exp.startDate ? new Date(exp.startDate) : null,
      endDate: exp.endDate ? new Date(exp.endDate) : null
    }));

    resume.education = resume.education.map(edu => ({
      ...edu,
      startDate: edu.startDate ? new Date(edu.startDate) : null,
      endDate: edu.endDate ? new Date(edu.endDate) : null
    }));

    resume.projects = resume.projects.map(proj => ({
      ...proj,
      startDate: proj.startDate ? new Date(proj.startDate) : null,
      endDate: proj.endDate ? new Date(proj.endDate) : null
    }));

    resume.certifications = resume.certifications.map(cert => ({
      ...cert,
      issueDate: cert.issueDate ? new Date(cert.issueDate) : null,
      expiryDate: cert.expiryDate ? new Date(cert.expiryDate) : null
    }));

    return resume;
  }

  private checkVersion(): void {
    if (!this.isBrowser) return;
    const storedVersion = localStorage.getItem(this.VERSION_KEY);

    if (storedVersion && storedVersion !== this.CURRENT_VERSION) {
      console.warn(
        `Resume data version mismatch. Stored: ${storedVersion}, Current: ${this.CURRENT_VERSION}`
      );

    }
  }

  getStorageInfo(): { used: number; available: number; percentage: number } {
    if (!this.isBrowser) return { used: 0, available: 0, percentage: 0 };
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      const used = data ? new Blob([data]).size : 0;
      const available = 5 * 1024 * 1024;
      const percentage = (used / available) * 100;

      return {
        used,
        available,
        percentage: Math.round(percentage * 100) / 100
      };
    } catch (error) {
      return { used: 0, available: 0, percentage: 0 };
    }
  }
}
