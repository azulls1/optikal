import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../services/seo.service';

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './faq.component.html',
  styleUrl: './faq.component.css'
})
export class FaqComponent implements OnInit {
  private seo = inject(SeoService);
  openIndex = signal<number | null>(null);

  ngOnInit() {
    this.seo.setPageSeo(
      'Preguntas Frecuentes - Óptica Principal',
      'Respuestas a las preguntas más comunes sobre nuestros servicios de óptica.',
      'preguntas frecuentes, FAQ, óptica, examen de vista'
    );
  }

  faqs = [
    {
      question: '¿Con qué frecuencia debo hacerme un examen de la vista?',
      answer: 'Se recomienda realizarse un examen de la vista cada 1-2 años. Si tienes factores de riesgo como diabetes, antecedentes familiares de enfermedades oculares o usas lentes, es recomendable hacerlo con mayor frecuencia.'
    },
    {
      question: '¿Cuánto tiempo toma hacer un examen de la vista?',
      answer: 'Un examen completo de la vista toma aproximadamente 30-45 minutos. Esto incluye la evaluación de agudeza visual, pruebas de campo visual y evaluación de la salud ocular.'
    },
    {
      question: '¿Aceptan seguros médicos?',
      answer: 'Sí, aceptamos la mayoría de los seguros médicos y planes de visión. Te recomendamos contactarnos para verificar la cobertura de tu seguro específico.'
    },
    {
      question: '¿Qué debo traer a mi cita?',
      answer: 'Te recomendamos traer tu identificación, tarjeta de seguro médico (si aplica), tus lentes actuales (graduados o de contacto) y una lista de medicamentos que estés tomando.'
    },
    {
      question: '¿Puedo usar lentes de contacto si tengo astigmatismo?',
      answer: 'Sí, existen lentes de contacto tóricos diseñados específicamente para personas con astigmatismo. Nuestro equipo te ayudará a encontrar la mejor opción para tu caso.'
    },
    {
      question: '¿Cuánto tiempo toma hacer mis lentes?',
      answer: 'Los lentes simples generalmente están listos en 1-2 días. Los lentes progresivos o con tratamientos especiales pueden tomar de 1 a 2 semanas dependiendo de la complejidad.'
    }
  ];

  toggleFaq(index: number) {
    this.openIndex.set(this.openIndex() === index ? null : index);
  }
}
