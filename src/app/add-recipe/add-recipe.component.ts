import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { RecetaService } from '../receta.service';
import { Receta } from '../receta.model';

@Component({
  selector: 'app-add-recipe',
  templateUrl: './add-recipe.component.html',
  styleUrls: ['./add-recipe.component.css'],
  standalone:false
})
export class AddRecipeComponent {
  nuevaReceta: {
    titulo: string;
    descripcion: string;
    ingredientes: string;
    pasos: string;
  } = {
    titulo: '',
    descripcion: '',
    ingredientes: '',
    pasos: ''
  };

  constructor(private recetaService: RecetaService, private router: Router) {}

  onSubmit() {
    const nueva: Receta = {
      id: Date.now(),
      titulo: this.nuevaReceta.titulo,
      descripcion: this.nuevaReceta.descripcion,
      ingredientes: this.nuevaReceta.ingredientes
        .split(',')
        .map(i => i.trim()),
      pasos: this.nuevaReceta.pasos
    };

    this.recetaService.agregarReceta(nueva);

    // ✅ Limpia el formulario para evitar duplicación futura
    this.nuevaReceta = {
      titulo: '',
      descripcion: '',
      ingredientes: '',
      pasos: ''
    };

    // ✅ Redirige al listado
    this.router.navigate(['/recetas']);
  }
}
