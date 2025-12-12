import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface NavOption {
  id: string;
  label: string;
  active?: boolean;
}

export interface NavCategory {
  categoryId: string;
  categoryName: string;
  title: string;
  options: NavOption[];
}

@Injectable({
  providedIn: 'root'
})
export class NavigationService {
  
  private selectedButtonSubject = new BehaviorSubject<string>('category1');
  public selectedButton$ = this.selectedButtonSubject.asObservable();
  
  private navCategoriesSubject = new BehaviorSubject<NavCategory[]>([
    {
      categoryId: 'category1',
      categoryName: 'Yamaha Motos',
      title: 'Catálogo de Motos',
      options: [
        { id: 'option1', label: 'Deportivas', active: true },
        { id: 'option2', label: 'Touring', active: false },
        { id: 'option3', label: 'Cruiser', active: false },
        { id: 'option4', label: 'Off-Road', active: false },
      ]
    },
    {
      categoryId: 'category2',
      categoryName: 'Yamaha Accesorios',
      title: 'Accesorios y Repuestos',
      options: [
        { id: 'option5', label: 'Cascos', active: true },
        { id: 'option6', label: 'Guantes', active: false },
        { id: 'option7', label: 'Neumáticos', active: false },
        { id: 'option8', label: 'Luces LED', active: false },
        { id: 'option9', label: 'Escape', active: false },
      ]
    },
    {
      categoryId: 'category3',
      categoryName: 'Yamaha Servicio',
      title: 'Servicio Técnico',
      options: [
        { id: 'option10', label: 'Mantenimiento', active: true },
        { id: 'option11', label: 'Reparaciones', active: false },
        { id: 'option12', label: 'Inspección', active: false },
        { id: 'option13', label: 'Garantía', active: false },
        { id: 'option14', label: 'Contacto', active: false },
      ]
    }
  ]);
  
  public navCategories$ = this.navCategoriesSubject.asObservable();
  
  constructor() {}
  
  // Cambiar la categoría seleccionada
  selectCategory(categoryId: string) {
    this.selectedButtonSubject.next(categoryId);
  }
  
  // Obtener la categoría actual
  getCurrentCategory(): NavCategory | undefined {
    const categories = this.navCategoriesSubject.value;
    const categoryId = this.selectedButtonSubject.value;
    return categories.find(cat => cat.categoryId === categoryId);
  }
  
  // Obtener todas las categorías
  getCategories(): NavCategory[] {
    return this.navCategoriesSubject.value;
  }
  
  // Obtener el ID de la categoría seleccionada
  getSelectedCategoryId(): string {
    return this.selectedButtonSubject.value;
  }
}
