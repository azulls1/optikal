import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../services/seo.service';

@Component({
  selector: 'app-servicios',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './servicios.component.html',
  styleUrl: './servicios.component.css'
})
export class ServiciosComponent implements OnInit {
  private seo = inject(SeoService);

  ngOnInit() {
    this.seo.setPageSeo(
      'Servicios - Óptica Principal',
      'Exámenes de la vista, lentes graduados, lentes de contacto y reparaciones profesionales.',
      'examen de vista, lentes graduados, lentes de contacto, reparación lentes'
    );
  }

  services = [
    {
      iconPath: 'M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z',
      title: 'Exámenes de la Vista',
      description: 'Evaluaciones completas con tecnología de última generación para cuidar tu salud visual.',
      features: ['Examen de agudeza visual', 'Prueba de campo visual', 'Evaluación de presión ocular'],
      cta: 'Agendar Examen',
      ctaLink: 'tel:+1-555-0123',
      isExternal: true
    },
    {
      iconPath: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z',
      title: 'Lentes Graduados',
      description: 'La mejor selección de monturas y lentes para una visión perfecta.',
      features: ['Monturas de diseño', 'Lentes progresivos', 'Tratamientos especiales'],
      cta: 'Ver Marcas',
      ctaLink: '/marcas',
      isExternal: false
    },
    {
      iconPath: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
      title: 'Lentes de Contacto',
      description: 'Lentes de contacto para cada necesidad con asesoramiento experto.',
      features: ['Lentes diarias', 'Lentes mensuales', 'Lentes tóricos'],
      cta: 'Consultar Disponibilidad',
      ctaLink: 'tel:+1-555-0123',
      isExternal: true
    },
    {
      iconPath: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z',
      title: 'Reparaciones',
      description: 'Restauramos tus lentes y monturas con rapidez y garantía.',
      features: ['Ajuste de monturas', 'Cambio de lentes', 'Soldadura de metales'],
      cta: 'Solicitar Reparación',
      ctaLink: 'tel:+1-555-0123',
      isExternal: true
    }
  ];
}
