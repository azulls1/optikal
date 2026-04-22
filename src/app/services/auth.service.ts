import { Injectable, inject, signal } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { SupabaseService } from './supabase.service';

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private sb = inject(SupabaseService);
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  currentUser$: Observable<User | null> = this.currentUserSubject.asObservable();
  loading = signal(true);

  constructor() {
    this.initAuth();
  }

  private async initAuth() {
    const { data } = await this.sb.getSession();
    if (data.session?.user) {
      this.setUserFromSession(data.session.user);
    }
    this.loading.set(false);

    this.sb.onAuthStateChange((_event, session) => {
      if (session?.user) {
        this.setUserFromSession(session.user);
      } else {
        this.currentUserSubject.next(null);
      }
    });
  }

  private setUserFromSession(authUser: any) {
    const user: User = {
      id: authUser.id,
      name: authUser.user_metadata?.['name'] || authUser.email?.split('@')[0] || 'Admin',
      email: authUser.email || '',
      role: authUser.user_metadata?.['role'] || 'admin'
    };
    this.currentUserSubject.next(user);
  }

  async login(email: string, password: string): Promise<{ success: boolean; message: string }> {
    const { data, error } = await this.sb.signIn(email, password);
    if (error) {
      return { success: false, message: error.message };
    }
    if (data.user) {
      this.setUserFromSession(data.user);
    }
    return { success: true, message: 'Inicio de sesion exitoso' };
  }

  async logout(): Promise<void> {
    await this.sb.signOut();
    this.currentUserSubject.next(null);
  }

  isAuthenticated(): boolean {
    return !!this.currentUserSubject.value;
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }
}
