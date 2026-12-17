import { Component,CUSTOM_ELEMENTS_SCHEMA  } from '@angular/core';
import { SectionTitle } from '../../../components/section-title/section-title';
import { CLASSES, CERTIFICATIONS } from '../../../../core/data/portfolio';
import { ClassCard } from '../../../components/class-card/class-card';
import { CertificationCard } from '../../../components/certification-card/certification-card';
import { register } from 'swiper/element/bundle';
register();  


@Component({
  imports: [SectionTitle, ClassCard, CertificationCard],
  selector: 'app-education',
  styleUrl: './education.scss',
  templateUrl: './education.html',
    schemas: [CUSTOM_ELEMENTS_SCHEMA],

})
export class Education {
  classes = CLASSES;
  certifications = CERTIFICATIONS;

}
