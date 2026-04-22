import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SupabaseService } from '../../services/supabase.service';

interface Cliente {
  id: string;
  nombre: string;
  email: string;
  telefono: string;
  direccion: string;
  fecha_registro: string;
  ultima_visita: string;
}

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './clientes.component.html',
  styleUrl: './clientes.component.css'
})
export class ClientesComponent implements OnInit {
  private sb = inject(SupabaseService);
  private fb = inject(FormBuilder);

  clientes = signal<Cliente[]>([]);
  searchTerm = signal('');
  showModal = signal(false);
  editingCliente = signal<Cliente | null>(null);
  loading = signal(true);
  clienteForm!: FormGroup;

  filteredClientes = computed(() => {
    const term = this.searchTerm().toLowerCase();
    if (!term) return this.clientes();
    return this.clientes().filter(c =>
      c.nombre.toLowerCase().includes(term) ||
      c.email.toLowerCase().includes(term) ||
      c.telefono.includes(term)
    );
  });

  async ngOnInit() {
    this.clienteForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      telefono: ['', [Validators.required]],
      direccion: ['', [Validators.required]],
    });
    await this.loadClientes();
  }

  private async loadClientes() {
    this.loading.set(true);
    const { data, error } = await this.sb.getClientes();
    if (!error && data) {
      this.clientes.set(data);
    }
    this.loading.set(false);
  }

  onSearch(event: Event) {
    this.searchTerm.set((event.target as HTMLInputElement).value);
  }

  openNew() {
    this.editingCliente.set(null);
    this.clienteForm.reset();
    this.showModal.set(true);
  }

  openEdit(cliente: Cliente) {
    this.editingCliente.set(cliente);
    this.clienteForm.patchValue(cliente);
    this.showModal.set(true);
  }

  closeModal() {
    this.showModal.set(false);
    this.editingCliente.set(null);
  }

  async onSubmit() {
    if (this.clienteForm.invalid) return;

    const data = this.clienteForm.value;
    const editing = this.editingCliente();

    if (editing) {
      const { error } = await this.sb.updateCliente(editing.id, data);
      if (!error) {
        this.clientes.update(list =>
          list.map(c => c.id === editing.id ? { ...c, ...data } : c)
        );
      }
    } else {
      const { data: created, error } = await this.sb.createCliente({
        ...data,
        fecha_registro: new Date().toISOString().split('T')[0],
        ultima_visita: new Date().toISOString().split('T')[0]
      });
      if (!error && created) {
        this.clientes.update(list => [created, ...list]);
      }
    }

    this.closeModal();
  }

  async deleteCliente(id: string) {
    const { error } = await this.sb.deleteCliente(id);
    if (!error) {
      this.clientes.update(list => list.filter(c => c.id !== id));
    }
  }

  exportCSV() {
    const headers = 'Nombre,Email,Telefono,Direccion,Fecha Registro,Ultima Visita\n';
    const rows = this.clientes().map(c =>
      `"${c.nombre}","${c.email}","${c.telefono}","${c.direccion}","${c.fecha_registro}","${c.ultima_visita}"`
    ).join('\n');
    this.download(headers + rows, 'clientes.csv', 'text/csv');
  }

  exportJSON() {
    this.download(JSON.stringify(this.clientes(), null, 2), 'clientes.json', 'application/json');
  }

  private download(content: string, filename: string, type: string) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }
}
