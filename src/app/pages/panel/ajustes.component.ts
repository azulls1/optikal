import { Component, inject, signal } from '@angular/core';
import { SupabaseService } from '../../services/supabase.service';

@Component({
  selector: 'app-ajustes',
  standalone: true,
  templateUrl: './ajustes.component.html',
  styleUrl: './ajustes.component.css'
})
export class AjustesComponent {
  private sb = inject(SupabaseService);

  message = signal('');
  messageType = signal<'success' | 'error'>('success');
  exporting = signal(false);

  async exportBackup() {
    this.exporting.set(true);
    const [clientes, productos, costos] = await Promise.all([
      this.sb.getClientes(),
      this.sb.getProductos(),
      this.sb.getCostosConfig()
    ]);

    const backup = {
      _meta: { exportDate: new Date().toISOString(), version: '2.0.0', source: 'supabase' },
      clientes: clientes.data || [],
      productos: productos.data || [],
      costos: costos.data || null
    };

    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `optikal-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    this.exporting.set(false);
    this.showMessage('Backup exportado exitosamente', 'success');
  }

  private showMessage(text: string, type: 'success' | 'error') {
    this.message.set(text);
    this.messageType.set(type);
    setTimeout(() => this.message.set(''), 3000);
  }
}
