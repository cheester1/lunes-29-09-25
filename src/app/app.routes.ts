import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./consumo_api/pages/dashboard/dashboard').then(m => m.Dashboard),
    children: [
      {
        path: 'busqueda',
        loadComponent: () =>
          import('./consumo_api/pages/busqueda/busqueda').then(m => m.Busqueda)
      },
      {
        path: 'producto',
        loadComponent: () =>
          import('./consumo_api/pages/producto/producto').then(m => m.Producto)
      },
      {
    path:"**",
    redirectTo: 'busqueda'
     }
    ]
  },
  {
    path:"**",
    redirectTo: 'dashboard'
  }
];
