import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { NavigationService, NavOption, NavCategory } from '../services/navigation.service';

@Component({
  selector: 'app-componente-dos',
  imports: [CommonModule],
  templateUrl: './componente-dos.html',
  styleUrl: './componente-dos.scss',
})
export class ComponenteDos implements OnInit {

  currentCategory: NavCategory | undefined;
  navOptions: NavOption[] = [];
  categoryTitle: string = '';
  selectedOptionId: string = '';

  constructor(
    private navigationService: NavigationService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    // Suscribirse a cambios de categoría
    this.navigationService.selectedButton$.subscribe(categoryId => {
      this.updateCategory();
      this.resetSelectedOption();
      // Navegar automáticamente a la primera opción funcional
      this.navigateToFirstOption();
    });

    // Cargar la categoría inicial
    this.updateCategory();
    this.resetSelectedOption();
    // Navegar automáticamente a la primera opción funcional al iniciar
    this.navigateToFirstOption();

    // Monitorear cambios en la ruta
    this.router.events.subscribe(() => {
      this.updateSelectedOption();
    });
  }

  private updateCategory() {
    this.currentCategory = this.navigationService.getCurrentCategory();
    if (this.currentCategory) {
      this.categoryTitle = this.currentCategory.title;
      this.navOptions = this.currentCategory.options;
    }
  }

  private resetSelectedOption() {
    if (this.navOptions.length > 0) {
      this.selectedOptionId = this.navOptions[0].id;
    }
  }

  private updateSelectedOption() {
    // Aquí se actualizaría el estado visual basado en la ruta actual
    const routeState = this.router.routerState.root.firstChild;
    if (routeState) {
      const routeData = routeState.component;
      // Lógica para actualizar la opción seleccionada
    }
  }

  onNavigate(option: NavOption) {
    // Solo las opciones de Motos (category1) son funcionales
    const functionalOptions = ['option1', 'option2', 'option3'];
    
    if (functionalOptions.includes(option.id)) {
      this.selectedOptionId = option.id;
      
      // Mapear la opción a una ruta
      const routeMap: {[key: string]: string} = {
        'option1': '/deportivas',
        'option2': '/touring',
        'option3': '/cruiser'
      };

      const route = routeMap[option.id];
      if (route) {
        this.router.navigate([route]);
      }
    }
  }

  isOptionActive(option: NavOption): boolean {
    return this.selectedOptionId === option.id;
  }

  isFunctional(option: NavOption): boolean {
    const functionalOptions = ['option1', 'option2', 'option3'];
    return functionalOptions.includes(option.id);
  }

  private navigateToFirstOption() {
    // Mapear la opción a una ruta
    const routeMap: {[key: string]: string} = {
      'option1': '/deportivas',
      'option5': '/cascos',
      'option10': '/mantenimiento'
    };

    // Obtener la primera opción funcional de la categoría actual
    const firstFunctionalOption = this.navOptions.find(opt => this.isFunctional(opt));
    if (firstFunctionalOption) {
      const route = routeMap[firstFunctionalOption.id];
      if (route) {
        this.router.navigate([route]);
      }
    }
  }

}
