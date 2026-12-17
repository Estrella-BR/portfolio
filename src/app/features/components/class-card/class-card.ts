import { Component, input } from '@angular/core';
import { Class } from '../../../core/models/class';

@Component({
  imports: [],
  selector: 'app-class-card',
  styleUrl: './class-card.scss',
  templateUrl: './class-card.html',
})
export class ClassCard {
    class = input.required<Class>();

}
