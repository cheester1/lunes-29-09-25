import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface lista {
  nombre: string;
  precio: number;
  imagen: string;
}

interface button {
  nombre:string;
  imagen: string;
}

@Component({
  selector: 'app-producto',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './producto.html',
  styleUrls: ['./producto.scss']
})
export class Producto {
  productos: lista[] = [
    {
      nombre: 'Coca Cola',
      precio: 5.00,
      imagen: 'https://socialdrinks.pe/wp-content/uploads/2024/11/765_coca-1.png'
    },
    {
      nombre: 'Pepsi',
      precio: 4.50,
      imagen: 'https://wongfood.vtexassets.com/arquivos/ids/767419/422251-01-4732.jpg?v=638814478834730000'
    },
    {
      nombre: 'Fanta',
      precio: 4.75,
      imagen: 'https://wongfood.vtexassets.com/arquivos/ids/727406-800-auto?v=638633469973930000&width=800&height=auto&aspect=true'
    },
    {
      nombre: 'Sprite',
      precio: 5.25,
      imagen: 'https://plazavea.vteximg.com.br/arquivos/ids/28872074-418-418/118819.jpg'
    },
    {
      nombre: 'Inka Cola',
      precio: 5.50,
      imagen: 'https://plazavea.vteximg.com.br/arquivos/ids/21894303-512-512/20102589.jpg'
    }
  ];


  botones: button[] = [
    {
      nombre: 'carrito',
      imagen: 'https://cdn-icons-png.flaticon.com/128/2435/2435281.png'
    },
    {
      nombre: 'buy',
      imagen: 'https://cdn-icons-png.flaticon.com/128/7303/7303424.png'
    },
    {
      nombre: '',
      imagen: ''
    },
    {
      nombre: '',
      imagen: ''
    },
    {
      nombre: '',
      imagen: ''
    }
  ];
}
