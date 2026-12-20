import { Injectable } from '@angular/core';
import { Project } from '../models/project.model';
import { PROJECTS } from '../data/projects.data';

@Injectable({ providedIn: 'root' })
export class ProjectService {
  getAll(): Project[] {
    return PROJECTS;
  }

  getById(id: string): Project | undefined {
    return PROJECTS.find(p => p.id === id);
  }

  categories(): string[] {
    return [...new Set(PROJECTS.map(p => p.category))];
  }
}