import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class StorageService {
  private readonly TOKEN_KEY = 'optica_token';
  private readonly USER_KEY = 'optica_user';
  private readonly DATA_PREFIX = 'optica_data_';

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  setToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
  }

  removeToken(): void {
    localStorage.removeItem(this.TOKEN_KEY);
  }

  getUser(): any {
    const user = localStorage.getItem(this.USER_KEY);
    return user ? JSON.parse(user) : null;
  }

  setUser(user: any): void {
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
  }

  removeUser(): void {
    localStorage.removeItem(this.USER_KEY);
  }

  getData<T>(key: string): T | null {
    const data = localStorage.getItem(this.DATA_PREFIX + key);
    return data ? JSON.parse(data) : null;
  }

  setData(key: string, data: any): void {
    localStorage.setItem(this.DATA_PREFIX + key, JSON.stringify(data));
  }

  removeData(key: string): void {
    localStorage.removeItem(this.DATA_PREFIX + key);
  }

  getAllData(): Record<string, any> {
    const data: Record<string, any> = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith(this.DATA_PREFIX)) {
        const cleanKey = key.replace(this.DATA_PREFIX, '');
        data[cleanKey] = JSON.parse(localStorage.getItem(key)!);
      }
    }
    return data;
  }

  exportAllData(): string {
    const allData: Record<string, any> = {
      _meta: { exportDate: new Date().toISOString(), version: '1.0.0' }
    };
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith(this.DATA_PREFIX)) {
        allData[key] = JSON.parse(localStorage.getItem(key)!);
      }
    }
    return JSON.stringify(allData, null, 2);
  }

  importAllData(jsonString: string): boolean {
    try {
      const data = JSON.parse(jsonString);
      Object.keys(data).forEach(key => {
        if (key !== '_meta') {
          localStorage.setItem(key, JSON.stringify(data[key]));
        }
      });
      return true;
    } catch {
      return false;
    }
  }

  getStorageSize(): number {
    let total = 0;
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)!;
      total += key.length + (localStorage.getItem(key)?.length || 0);
    }
    return total;
  }

  getDataKeys(): string[] {
    const keys: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith(this.DATA_PREFIX)) {
        keys.push(key.replace(this.DATA_PREFIX, ''));
      }
    }
    return keys;
  }

  clearAllData(): void {
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith(this.DATA_PREFIX) || key === this.TOKEN_KEY || key === this.USER_KEY) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach(key => localStorage.removeItem(key));
  }
}
