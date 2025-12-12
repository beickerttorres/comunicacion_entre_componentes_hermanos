import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationService } from '../services/navigation.service';

@Component({
  selector: 'app-componente-uno',
  imports: [CommonModule],
  templateUrl: './componente-uno.html',
  styleUrl: './componente-uno.scss',
})
export class ComponenteUno implements OnInit {
  
  logoUrl = 'https://www.yamaha-motor.eu/es/es/productos/motocicletas/img/yamaha-logo.svg';
  
  buttons = [
    { id: 'category1', label: 'Motos', category: 'Yamaha Motos' },
    { id: 'category2', label: 'Accesorios', category: 'Yamaha Accesorios' },
    { id: 'category3', label: 'Servicio', category: 'Yamaha Servicio' }
  ];
  
  selectedButtonId: string = 'category1';

  constructor(private navigationService: NavigationService) {}

  ngOnInit() {
    // Suscribirse a cambios de categoría seleccionada
    this.navigationService.selectedButton$.subscribe(categoryId => {
      this.selectedButtonId = categoryId;
    });
  }

  onButtonClick(buttonId: string) {
    this.navigationService.selectCategory(buttonId);
  }

  isButtonActive(buttonId: string): boolean {
    return this.selectedButtonId === buttonId;
  }

}
