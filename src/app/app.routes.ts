import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { noAuthGuard } from './guards/no-auth.guard';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home.component').then(m => m.HomeComponent) },
  { path: 'servicios', loadComponent: () => import('./pages/servicios.component').then(m => m.ServiciosComponent) },
  { path: 'marcas', loadComponent: () => import('./pages/marcas.component').then(m => m.MarcasComponent) },
  { path: 'faq', loadComponent: () => import('./pages/faq.component').then(m => m.FaqComponent) },
  { path: 'contacto', loadComponent: () => import('./pages/contacto.component').then(m => m.ContactoComponent) },
  {
    path: 'panel',
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      { path: 'login', loadComponent: () => import('./pages/panel/login.component').then(m => m.LoginComponent), canActivate: [noAuthGuard] },
      {
        path: 'administrativo',
        loadComponent: () => import('./pages/panel/administrativo.component').then(m => m.AdministrativoComponent),
        canActivate: [authGuard],
        children: [
          { path: '', redirectTo: 'clientes', pathMatch: 'full' },
          { path: 'clientes', loadComponent: () => import('./pages/panel/clientes.component').then(m => m.ClientesComponent) },
          { path: 'inventario', loadComponent: () => import('./pages/panel/inventario.component').then(m => m.InventarioComponent) },
          { path: 'costos', loadComponent: () => import('./pages/panel/costos.component').then(m => m.CostosComponent) },
          { path: 'ajustes', loadComponent: () => import('./pages/panel/ajustes.component').then(m => m.AjustesComponent) },
        ]
      }
    ]
  },
  { path: '**', redirectTo: '' }
];
