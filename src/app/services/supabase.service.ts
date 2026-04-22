import { Injectable } from '@angular/core';
import { createClient, SupabaseClient, AuthChangeEvent, Session } from '@supabase/supabase-js';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class SupabaseService {
  private supabase: SupabaseClient;

  constructor() {
    this.supabase = createClient(environment.supabaseUrl, environment.supabaseAnonKey);
  }

  get client(): SupabaseClient {
    return this.supabase;
  }

  // --- Auth ---
  async signIn(email: string, password: string) {
    return this.supabase.auth.signInWithPassword({ email, password });
  }

  async signUp(email: string, password: string) {
    return this.supabase.auth.signUp({ email, password });
  }

  async signOut() {
    return this.supabase.auth.signOut();
  }

  async getSession() {
    return this.supabase.auth.getSession();
  }

  onAuthStateChange(callback: (event: AuthChangeEvent, session: Session | null) => void) {
    return this.supabase.auth.onAuthStateChange(callback);
  }

  // --- Clientes ---
  private readonly CLIENTES = 'iagentek_optikal_clientes';

  async getClientes() {
    return this.supabase.from(this.CLIENTES).select('*').order('created_at', { ascending: false });
  }

  async createCliente(cliente: any) {
    return this.supabase.from(this.CLIENTES).insert(cliente).select().single();
  }

  async updateCliente(id: string, data: any) {
    return this.supabase.from(this.CLIENTES).update(data).eq('id', id).select().single();
  }

  async deleteCliente(id: string) {
    return this.supabase.from(this.CLIENTES).delete().eq('id', id);
  }

  // --- Productos (Inventario) ---
  private readonly PRODUCTOS = 'iagentek_optikal_productos';

  async getProductos() {
    return this.supabase.from(this.PRODUCTOS).select('*').order('created_at', { ascending: false });
  }

  async createProducto(producto: any) {
    return this.supabase.from(this.PRODUCTOS).insert(producto).select().single();
  }

  async updateProducto(id: string, data: any) {
    return this.supabase.from(this.PRODUCTOS).update(data).eq('id', id).select().single();
  }

  async deleteProducto(id: string) {
    return this.supabase.from(this.PRODUCTOS).delete().eq('id', id);
  }

  // --- Costos Config ---
  private readonly COSTOS = 'iagentek_optikal_costos_config';

  async getCostosConfig() {
    return this.supabase.from(this.COSTOS).select('*').single();
  }

  async upsertCostosConfig(config: any) {
    return this.supabase.from(this.COSTOS).upsert({ id: 'default', ...config }).select().single();
  }

  // --- Contacto Mensajes ---
  private readonly CONTACTO = 'iagentek_optikal_contacto';

  async createMensajeContacto(mensaje: any) {
    return this.supabase.from(this.CONTACTO).insert(mensaje).select().single();
  }

  async getMensajesContacto() {
    return this.supabase.from(this.CONTACTO).select('*').order('created_at', { ascending: false });
  }
}
