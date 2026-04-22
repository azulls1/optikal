import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface ChatMessage {
  text: string;
  isBot: boolean;
  time: string;
}

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './chatbot.component.html',
  styleUrl: './chatbot.component.css'
})
export class ChatbotComponent {
  isOpen = signal(false);
  isTyping = signal(false);
  messages = signal<ChatMessage[]>([]);
  userInput = '';

  private responses: Record<string, string> = {
    'hola': '¡Hola! Soy el asistente virtual de Óptica Principal. ¿En qué puedo ayudarte?',
    'servicios': 'Ofrecemos: exámenes de la vista, lentes graduados, lentes de contacto y reparaciones. ¿Te gustaría saber más de alguno?',
    'precio': 'Los precios varían según el tipo de servicio y producto. Llámanos al +1 (555) 012-3456 para una cotización personalizada.',
    'cita': 'Para agendar una cita, puedes llamarnos al +1 (555) 012-3456 o visitarnos en nuestro local.',
    'horario': 'Nuestros horarios son: Lunes a Viernes 9:00 AM - 6:00 PM, Sábados 9:00 AM - 2:00 PM. Domingos cerrado.',
    'ubicacion': 'Estamos ubicados en 123 Calle Principal, Ciudad, Estado 12345.',
    'direccion': 'Estamos ubicados en 123 Calle Principal, Ciudad, Estado 12345.',
    'marcas': 'Trabajamos con las mejores marcas: Ray-Ban, Oakley, Prada, Gucci, Versace y Tom Ford.',
    'examen': 'Nuestros exámenes de la vista son completos y realizados con tecnología de última generación. Duran aproximadamente 30-45 minutos.',
    'contacto': 'Puedes contactarnos al +1 (555) 012-3456 o por email a info@optica-principal.com.',
    'gracias': '¡De nada! ¿Hay algo más en lo que pueda ayudarte?'
  };

  toggle() {
    this.isOpen.update(v => !v);
    if (this.isOpen() && this.messages().length === 0) {
      this.addBotMessage('¡Hola! Soy el asistente virtual de Óptica Principal. ¿En qué puedo ayudarte?');
    }
  }

  sendMessage() {
    const text = this.userInput.trim();
    if (!text) return;
    this.messages.update(msgs => [...msgs, { text, isBot: false, time: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }) }]);
    this.userInput = '';
    this.isTyping.set(true);
    const delay = 1000 + Math.random() * 1000;
    setTimeout(() => {
      this.isTyping.set(false);
      this.addBotMessage(this.getResponse(text.toLowerCase()));
    }, delay);
  }

  onKeyDown(event: KeyboardEvent) {
    if (event.key === 'Enter') this.sendMessage();
  }

  private addBotMessage(text: string) {
    this.messages.update(msgs => [...msgs, { text, isBot: true, time: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }) }]);
  }

  private getResponse(input: string): string {
    for (const [keyword, response] of Object.entries(this.responses)) {
      if (input.includes(keyword)) return response;
    }
    return 'Gracias por tu mensaje. Para una atención más personalizada, llámanos al +1 (555) 012-3456 o visita nuestra página de contacto.';
  }
}
