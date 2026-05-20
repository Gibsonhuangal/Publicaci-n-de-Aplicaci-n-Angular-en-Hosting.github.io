import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  templateUrl: './footer.html',
  styleUrls: ['./footer.css'],
})
export class Footer {
  currentYear: number = new Date().getFullYear();
  
  // Tus datos exactos asignados a variables
  courseName: string = 'Soluciones Web y Aplicaciones Distribuidas';
}
