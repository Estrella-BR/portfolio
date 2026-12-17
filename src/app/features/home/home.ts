import { Component } from '@angular/core';
import { Hero } from './sections/hero/hero';
import { About } from './sections/about/about';
import { Experience } from './sections/experience/experience';
import { Projects } from './sections/projects/projects';
import { Footer } from '../../shared/footer/footer';
import { Skills } from './sections/skills/skills';
import { Contact } from './sections/contact/contact';
import { Education } from './sections/education/education';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    Hero,
    About,
    Experience,
    Projects,
    Footer,
    Skills,
    Contact,
    Education
],
  templateUrl: './home.html'
})
export class HomeComponent {}
