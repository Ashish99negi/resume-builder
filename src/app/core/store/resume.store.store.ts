import { computed } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import {
  Resume,
  DEFAULT_RESUME,
  PersonalInfo,
  Experience,
  Education,
  Skill,
  Project,
  Certification,
  TemplateType,
  ColorTheme
} from '../models/resume.model';

type ResumeState = Resume;

const initialState: ResumeState = DEFAULT_RESUME;

export const ResumeStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed((store) => ({
    hasExperience: computed(() => store.experience().length > 0),
    hasEducation: computed(() => store.education().length > 0),
    hasSkills: computed(() => store.skills().length > 0),
    hasProjects: computed(() => store.projects().length > 0),
    hasCertifications: computed(() => store.certifications().length > 0),
    isResumeEmpty: computed(() => {
      const personal = store.personalInfo();
      return !personal.fullName &&
             store.experience().length === 0 &&
             store.education().length === 0;
    }),
    completionPercentage: computed(() => {
      let completed = 0;
      let total = 7;

      const personal = store.personalInfo();
      if (personal.fullName) completed++;
      if (personal.email) completed++;
      if (personal.phone) completed++;
      if (store.experience().length > 0) completed++;
      if (store.education().length > 0) completed++;
      if (store.skills().length > 0) completed++;
      if (personal.summary) completed++;

      return Math.round((completed / total) * 100);
    })
  })),
  withMethods((store) => ({

    updatePersonalInfo(personalInfo: PersonalInfo) {
      patchState(store, { personalInfo });
    },

    addExperience(experience: Experience) {
      patchState(store, {
        experience: [...store.experience(), experience]
      });
    },

    updateExperience(id: string, updates: Partial<Experience>) {
      patchState(store, {
        experience: store.experience().map(exp =>
          exp.id === id ? { ...exp, ...updates } : exp
        )
      });
    },

    removeExperience(id: string) {
      patchState(store, {
        experience: store.experience().filter(exp => exp.id !== id)
      });
    },

    reorderExperience(experiences: Experience[]) {
      patchState(store, { experience: experiences });
    },

    addEducation(education: Education) {
      patchState(store, {
        education: [...store.education(), education]
      });
    },

    updateEducation(id: string, updates: Partial<Education>) {
      patchState(store, {
        education: store.education().map(edu =>
          edu.id === id ? { ...edu, ...updates } : edu
        )
      });
    },

    removeEducation(id: string) {
      patchState(store, {
        education: store.education().filter(edu => edu.id !== id)
      });
    },

    reorderEducation(education: Education[]) {
      patchState(store, { education });
    },

    addSkill(skill: Skill) {
      patchState(store, {
        skills: [...store.skills(), skill]
      });
    },

    updateSkill(id: string, updates: Partial<Skill>) {
      patchState(store, {
        skills: store.skills().map(skill =>
          skill.id === id ? { ...skill, ...updates } : skill
        )
      });
    },

    removeSkill(id: string) {
      patchState(store, {
        skills: store.skills().filter(skill => skill.id !== id)
      });
    },

    addProject(project: Project) {
      patchState(store, {
        projects: [...store.projects(), project]
      });
    },

    updateProject(id: string, updates: Partial<Project>) {
      patchState(store, {
        projects: store.projects().map(proj =>
          proj.id === id ? { ...proj, ...updates } : proj
        )
      });
    },

    removeProject(id: string) {
      patchState(store, {
        projects: store.projects().filter(proj => proj.id !== id)
      });
    },

    addCertification(certification: Certification) {
      patchState(store, {
        certifications: [...store.certifications(), certification]
      });
    },

    updateCertification(id: string, updates: Partial<Certification>) {
      patchState(store, {
        certifications: store.certifications().map(cert =>
          cert.id === id ? { ...cert, ...updates } : cert
        )
      });
    },

    removeCertification(id: string) {
      patchState(store, {
        certifications: store.certifications().filter(cert => cert.id !== id)
      });
    },

    selectTemplate(template: TemplateType) {
      patchState(store, { selectedTemplate: template });
    },

    changeTheme(theme: ColorTheme) {
      patchState(store, { theme });
    },

    loadResumeState(resume: Resume) {
      patchState(store, resume);
    },

    clearResume() {
      patchState(store, DEFAULT_RESUME);
    },

    getResumeState(): Resume {
      return {
        personalInfo: store.personalInfo(),
        experience: store.experience(),
        education: store.education(),
        skills: store.skills(),
        projects: store.projects(),
        certifications: store.certifications(),
        selectedTemplate: store.selectedTemplate(),
        theme: store.theme()
      };
    }
  }))
);
