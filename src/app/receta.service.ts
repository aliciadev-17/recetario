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
      descripcion: 'Sopa fría de tomate',
      ingredientes: ['Tomate', 'Pimiento', 'Pepino', 'Pan', 'Ajo'],
      pasos: 'Triturar todo y servir frío.'
    }
  ];

  getRecetas(): Receta[] {
    return [...this.recetas]; // evitar duplicados por referencia
  }

  agregarReceta(receta: Receta) {
    this.recetas.push(receta);
  }
}
