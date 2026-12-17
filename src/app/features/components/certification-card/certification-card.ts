import { Component, input } from '@angular/core';
import { Certification } from '../../../core/models/certification';

@Component({
  imports: [],
  selector: 'app-certification-card',
  styleUrl: './certification-card.scss',
  templateUrl: './certification-card.html',
})
export class CertificationCard {
  cert = input.required<Certification>();

}
