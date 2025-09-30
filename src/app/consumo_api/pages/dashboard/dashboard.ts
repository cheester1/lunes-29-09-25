import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SideMenu } from '../../components/side_menu/side/side-menu';
import { Header } from '../../components/side_menu/header/header';
@Component({
  selector: 'app-dashboard',
  imports: [RouterOutlet,SideMenu,Header],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {

}
