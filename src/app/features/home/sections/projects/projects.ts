import { Component } from '@angular/core';
import { PROJECTS } from '../../../../core/data/portfolio';
import { ProjectCard } from '../../../components/project-card/project-card';
import { SectionTitle } from '../../../components/section-title/section-title';

@Component({
  imports: [SectionTitle, ProjectCard],
  selector: 'app-projects',
  styleUrl: './projects.scss',
  templateUrl: './projects.html',
})
export class Projects {
    projects = PROJECTS;
}
