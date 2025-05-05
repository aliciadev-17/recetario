import { Injectable } from '@angular/core';
import { Receta } from './receta.model';

@Injectable({
  providedIn: 'root'
})
export class RecetaService {
  private recetas: Receta[] = [
    {
      id: 1,
      titulo: 'Tortilla de patatas',
      descripcion: 'Receta tradicional española',
      ingredientes: ['Patatas', 'Huevos', 'Cebolla', 'Sal', 'Aceite'],
      pasos: 'Pelar, cortar, freír, mezclar, cuajar y servir.'
    },
    {
      id: 2,
      titulo: 'Gazpacho andaluz',
      descripcion: 'Refrescante sopa fría de tomate',
      ingredientes: ['Tomate', 'Pepino', 'Pimiento', 'Ajo', 'Pan', 'Aceite', 'Vinagre'],
      pasos: 'Triturar todo y servir frío.'
    }
  ];

  getRecetas(): Receta[] {
    return this.recetas;
  }
  getRecetaPorId(id: number): Receta | undefined {
    return this.recetas.find(receta => receta.id === id);
  }
  
}
