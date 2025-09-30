import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

interface Menu {
  icon: string;
  nombre: string;
  route: string;
  description: string;
}

@Component({
  selector: 'app-side-menu',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './side-menu.html',
  styleUrls: ['./side-menu.scss']
})
export class SideMenu {
  menus: Menu[] = [
    
    {
      icon: 'search',
      nombre: 'Buscar',
      route: '/dashboard/busqueda',
      description: 'Buscar productos'
    },
    {
      icon: 'inventory_2',
      nombre: 'Productos',
      route: '/dashboard/producto',
      description: 'Listado de productos'
    }
  ];

  constructor(private router: Router) {}

  goTo(menu: Menu) {
    this.router.navigate([menu.route]);
  }
}
