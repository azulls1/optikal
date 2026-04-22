import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SeoService } from '../services/seo.service';
import { SupabaseService } from '../services/supabase.service';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './contacto.component.html',
  styleUrl: './contacto.component.css'
})
export class ContactoComponent implements OnInit {
  private seo = inject(SeoService);
  private sb = inject(SupabaseService);
  private fb = inject(FormBuilder);

  contactForm!: FormGroup;
  isSubmitting = signal(false);
  submitSuccess = signal(false);
  submitError = signal(false);

  ngOnInit() {
    this.seo.setPageSeo(
      'Contacto - Optica Principal',
      'Contactanos para agendar tu cita o resolver cualquier duda.',
      'contacto optica, agendar cita, telefono optica'
    );

    this.contactForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      telefono: ['', [Validators.required, Validators.pattern(/^[\+]?[1-9][\d]{0,15}$/)]],
      mensaje: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  async onSubmit() {
    if (this.contactForm.invalid) {
      this.submitError.set(true);
      setTimeout(() => this.submitError.set(false), 3000);
      return;
    }
    this.isSubmitting.set(true);
    this.submitError.set(false);

    const { error } = await this.sb.createMensajeContacto(this.contactForm.value);

    this.isSubmitting.set(false);
    if (error) {
      this.submitError.set(true);
      setTimeout(() => this.submitError.set(false), 3000);
    } else {
      this.submitSuccess.set(true);
      this.contactForm.reset();
      setTimeout(() => this.submitSuccess.set(false), 5000);
    }
  }
}
