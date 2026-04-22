import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../services/seo.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  private seo = inject(SeoService);

  ngOnInit() {
    this.seo.setPageSeo(
      'Óptica Principal - Cuidamos tu visión con excelencia',
      'Especialistas en exámenes de la vista, lentes graduados, lentes de contacto y reparaciones. Más de 20 años de experiencia.',
      'óptica, examen de vista, lentes graduados, lentes de contacto'
    );
    this.seo.setOpticianJsonLd();
  }

  stats = [
    {
      value: '20+',
      label: 'Años de experiencia',
      desc: 'Desde 2004 al servicio de tu salud visual'
    },
    {
      value: '10,000+',
      label: 'Pacientes atendidos',
      desc: 'Una comunidad que confía en nosotros'
    },
    {
      value: '6',
      label: 'Marcas premium',
      desc: 'Las mejores marcas del mercado'
    },
    {
      value: '98%',
      label: 'Satisfacción',
      desc: 'Calificación promedio de nuestros pacientes'
    }
  ];

  services = [
    {
      title: 'Exámenes de la Vista',
      description: 'Evaluación completa y precisa de tu salud visual con equipos de última generación. Detectamos problemas a tiempo para proteger tu visión.',
      iconPaths: [
        'M15 12a3 3 0 11-6 0 3 3 0 016 0z',
        'M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z'
      ],
      iconColor: '#04202C',
      iconBg: 'rgba(4,32,44,0.1)',
      features: [
        'Topografía corneal digital',
        'Evaluación de campo visual',
        'Detección de patologías oculares'
      ]
    },
    {
      title: 'Lentes Graduados',
      description: 'Amplia selección de monturas y lentes de alta calidad. Diseños modernos y clásicos adaptados a tu estilo de vida y graduación.',
      iconPaths: [
        'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'
      ],
      iconColor: '#304040',
      iconBg: 'rgba(48,64,64,0.1)',
      features: [
        'Más de 200 modelos de montura',
        'Lentes antirreflejo y fotocromáticos',
        'Asesoría personalizada de imagen'
      ]
    },
    {
      title: 'Lentes de Contacto',
      description: 'Lentes de contacto cómodos y seguros para una visión clara sin monturas. Soluciones para cada necesidad y estilo de vida.',
      iconPaths: [
        'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
      ],
      iconColor: '#5B7065',
      iconBg: 'rgba(91,112,101,0.1)',
      features: [
        'Lentes diarios, quincenales y mensuales',
        'Opciones para astigmatismo',
        'Adaptación y seguimiento incluidos'
      ]
    },
    {
      title: 'Reparaciones',
      description: 'Servicio profesional de reparación y mantenimiento para tus lentes y monturas. Resultados garantizados y entrega rápida.',
      iconPaths: [
        'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z',
        'M15 12a3 3 0 11-6 0 3 3 0 016 0z'
      ],
      iconColor: '#1A3036',
      iconBg: 'rgba(26,48,54,0.1)',
      features: [
        'Soldadura y ajuste de monturas',
        'Reemplazo de tornillos y almohadillas',
        'Limpieza ultrasónica profesional'
      ]
    }
  ];

  reasons = [
    {
      number: '01',
      title: 'Tecnología de Punta',
      desc: 'Contamos con los equipos más avanzados del mercado para diagnósticos precisos y resultados confiables. Nos actualizamos constantemente para ofrecerte lo mejor.'
    },
    {
      number: '02',
      title: 'Equipo Experto',
      desc: 'Nuestros optómetras y especialistas cuentan con certificaciones internacionales y más de 20 años de experiencia colectiva en el cuidado de la salud visual.'
    },
    {
      number: '03',
      title: 'Atención Personalizada',
      desc: 'Cada paciente es único. Dedicamos el tiempo necesario para entender tus necesidades y brindarte soluciones a la medida de tu vida y estilo.'
    }
  ];

  testimonials = [
    {
      quote: 'Llevo más de 5 años viniendo a Óptica Principal y la calidad del servicio siempre supera mis expectativas. El equipo es increíblemente profesional y atento.',
      name: 'María González',
      since: 'Cliente desde 2019',
      initials: 'MG'
    },
    {
      quote: 'El examen de la vista fue muy completo y me explicaron todo con paciencia. Encontré los lentes perfectos para mí. Sin duda el mejor lugar de la ciudad.',
      name: 'Carlos Ramírez',
      since: 'Cliente desde 2021',
      initials: 'CR'
    },
    {
      quote: 'Me adaptaron lentes de contacto por primera vez y la experiencia fue excelente. Me guiaron paso a paso y me dieron seguimiento durante todo el proceso.',
      name: 'Laura Vásquez',
      since: 'Cliente desde 2022',
      initials: 'LV'
    }
  ];
}
