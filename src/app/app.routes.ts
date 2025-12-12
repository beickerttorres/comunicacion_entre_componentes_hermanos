import { Routes } from '@angular/router';
import { DeportivasComponent } from './pages/deportivas/deportivas';
import { TouringComponent } from './pages/touring/touring';
import { CruiserComponent } from './pages/cruiser/cruiser';
import { CascosComponent } from './pages/cascos/cascos';
import { GuantesComponent } from './pages/guantes/guantes';
import { NeumaticoComponent } from './pages/neumaticos/neumaticos';
import { MantenimientoComponent } from './pages/mantenimiento/mantenimiento';
import { ReparacionesComponent } from './pages/reparaciones/reparaciones';

export const routes: Routes = [
  { path: '', redirectTo: 'deportivas', pathMatch: 'full' },
  
  // Categoría 1: Yamaha Motos
  { path: 'deportivas', component: DeportivasComponent },
  { path: 'touring', component: TouringComponent },
  { path: 'cruiser', component: CruiserComponent },
  
  // Categoría 2: Yamaha Accesorios
  { path: 'cascos', component: CascosComponent },
  { path: 'guantes', component: GuantesComponent },
  { path: 'neumaticos', component: NeumaticoComponent },
  
  // Categoría 3: Yamaha Servicio
  { path: 'mantenimiento', component: MantenimientoComponent },
  { path: 'reparaciones', component: ReparacionesComponent },
  
  { path: '**', redirectTo: 'deportivas' }
];
