import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SupabaseService } from '../../services/supabase.service';

interface Producto {
  id: string;
  sku: string;
  nombre: string;
  categoria: string;
  marca: string;
  precio: number;
  costo: number;
  stock: number;
  stock_minimo: number;
  descripcion: string;
}

@Component({
  selector: 'app-inventario',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './inventario.component.html',
  styleUrl: './inventario.component.css'
})
export class InventarioComponent implements OnInit {
  private sb = inject(SupabaseService);
  private fb = inject(FormBuilder);

  productos = signal<Producto[]>([]);
  searchTerm = signal('');
  showModal = signal(false);
  editingProducto = signal<Producto | null>(null);
  loading = signal(true);
  productoForm!: FormGroup;

  categorias = ['Monturas', 'Lentes', 'Lentes de Contacto', 'Accesorios', 'Cristales', 'Reparaciones'];

  filteredProductos = computed(() => {
    const term = this.searchTerm().toLowerCase();
    if (!term) return this.productos();
    return this.productos().filter(p =>
      p.nombre.toLowerCase().includes(term) ||
      p.sku.toLowerCase().includes(term) ||
      p.marca.toLowerCase().includes(term)
    );
  });

  async ngOnInit() {
    this.productoForm = this.fb.group({
      sku: ['', [Validators.required, Validators.pattern(/^[A-Z0-9]{3,10}$/)]],
      nombre: ['', [Validators.required]],
      categoria: ['', [Validators.required]],
      marca: ['', [Validators.required]],
      precio: [0, [Validators.required, Validators.min(0)]],
      costo: [0, [Validators.required, Validators.min(0)]],
      stock: [0, [Validators.required, Validators.min(0)]],
      stock_minimo: [0, [Validators.required, Validators.min(0)]],
      descripcion: ['']
    });
    await this.loadProductos();
  }

  private async loadProductos() {
    this.loading.set(true);
    const { data, error } = await this.sb.getProductos();
    if (!error && data) {
      this.productos.set(data);
    }
    this.loading.set(false);
  }

  getMargin(p: Producto): number {
    if (p.precio === 0) return 0;
    return Math.round(((p.precio - p.costo) / p.precio) * 100);
  }

  getMarginClass(p: Producto): string {
    const m = this.getMargin(p);
    if (m >= 50) return 'excellent';
    if (m >= 30) return 'good';
    return 'poor';
  }

  onSearch(event: Event) {
    this.searchTerm.set((event.target as HTMLInputElement).value);
  }

  openNew() {
    this.editingProducto.set(null);
    this.productoForm.reset({ precio: 0, costo: 0, stock: 0, stock_minimo: 0 });
    this.showModal.set(true);
  }

  openEdit(p: Producto) {
    this.editingProducto.set(p);
    this.productoForm.patchValue(p);
    this.showModal.set(true);
  }

  closeModal() {
    this.showModal.set(false);
    this.editingProducto.set(null);
  }

  async onSubmit() {
    if (this.productoForm.invalid) return;
    const data = this.productoForm.value;
    const editing = this.editingProducto();

    if (editing) {
      const { error } = await this.sb.updateProducto(editing.id, data);
      if (!error) {
        this.productos.update(list => list.map(p => p.id === editing.id ? { ...p, ...data } : p));
      }
    } else {
      const { data: created, error } = await this.sb.createProducto(data);
      if (!error && created) {
        this.productos.update(list => [created, ...list]);
      }
    }
    this.closeModal();
  }

  async deleteProducto(id: string) {
    const { error } = await this.sb.deleteProducto(id);
    if (!error) {
      this.productos.update(list => list.filter(p => p.id !== id));
    }
  }

  exportCSV() {
    const headers = 'SKU,Nombre,Categoria,Marca,Precio,Costo,Stock,Stock Minimo\n';
    const rows = this.productos().map(p =>
      `"${p.sku}","${p.nombre}","${p.categoria}","${p.marca}",${p.precio},${p.costo},${p.stock},${p.stock_minimo}`
    ).join('\n');
    this.download(headers + rows, 'inventario.csv', 'text/csv');
  }

  exportJSON() {
    this.download(JSON.stringify(this.productos(), null, 2), 'inventario.json', 'application/json');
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
