import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { SupabaseService } from '../../services/supabase.service';

interface CostosConfig {
  margen_general: number;
  margen_monturas: number;
  margen_lentes: number;
  margen_contacto: number;
  descuento_maximo: number;
  descuento_frecuente: number;
  descuento_mayoreo: number;
  impuesto: number;
  costo_envio: number;
  costo_instalacion: number;
}

@Component({
  selector: 'app-costos',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './costos.component.html',
  styleUrl: './costos.component.css'
})
export class CostosComponent implements OnInit {
  private sb = inject(SupabaseService);
  private fb = inject(FormBuilder);

  costosForm!: FormGroup;
  saved = signal(false);
  loading = signal(true);

  private defaults: CostosConfig = {
    margen_general: 30,
    margen_monturas: 40,
    margen_lentes: 35,
    margen_contacto: 25,
    descuento_maximo: 15,
    descuento_frecuente: 5,
    descuento_mayoreo: 10,
    impuesto: 16,
    costo_envio: 150,
    costo_instalacion: 200
  };

  async ngOnInit() {
    const { data } = await this.sb.getCostosConfig();
    const config = data ? {
      margen_general: data.margen_general,
      margen_monturas: data.margen_monturas,
      margen_lentes: data.margen_lentes,
      margen_contacto: data.margen_contacto,
      descuento_maximo: data.descuento_maximo,
      descuento_frecuente: data.descuento_frecuente,
      descuento_mayoreo: data.descuento_mayoreo,
      impuesto: data.impuesto,
      costo_envio: data.costo_envio,
      costo_instalacion: data.costo_instalacion
    } : this.defaults;
    this.costosForm = this.fb.group(config);
    this.loading.set(false);
  }

  async onSave() {
    await this.sb.upsertCostosConfig(this.costosForm.value);
    this.saved.set(true);
    setTimeout(() => this.saved.set(false), 3000);
  }

  restore() {
    this.costosForm.patchValue(this.defaults);
  }
}
