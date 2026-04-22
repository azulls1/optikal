import { Component, OnInit, inject } from '@angular/core';
import { SeoService } from '../services/seo.service';

@Component({
  selector: 'app-marcas',
  standalone: true,
  templateUrl: './marcas.component.html',
  styleUrl: './marcas.component.css'
})
export class MarcasComponent implements OnInit {
  private seo = inject(SeoService);

  ngOnInit() {
    this.seo.setPageSeo(
      'Marcas - Óptica Principal',
      'Trabajamos con las mejores marcas: Ray-Ban, Oakley, Prada, Gucci, Versace y Tom Ford.',
      'Ray-Ban, Oakley, Prada, Gucci, Versace, Tom Ford'
    );
  }

  brands = [
    { name: 'Ray-Ban', description: 'Lentes de sol icónicos con estilo atemporal' },
    { name: 'Oakley', description: 'Tecnología deportiva de alto rendimiento' },
    { name: 'Prada', description: 'Elegancia y sofisticación italiana' },
    { name: 'Gucci', description: 'Lujo y moda de alta gama' },
    { name: 'Versace', description: 'Diseño audaz y glamuroso' },
    { name: 'Tom Ford', description: 'Estilo contemporáneo y refinado' }
  ];

  pillars = [
    { title: 'Calidad Garantizada', description: 'Todas nuestras marcas cuentan con certificación de autenticidad y garantía de calidad.', iconPath: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' },
    { title: 'Tecnología Avanzada', description: 'Lentes con la última tecnología en protección UV, antirreflejante y resistencia.', iconPath: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z' },
    { title: 'Estilo y Diseño', description: 'Las últimas tendencias en diseño de monturas para todos los gustos y estilos.', iconPath: 'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z' }
  ];
}
