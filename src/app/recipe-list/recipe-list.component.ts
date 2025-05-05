import { Component, OnInit } from '@angular/core';
import { RecetaService } from '../receta.service';
import { Receta } from '../receta.model';

@Component({
  selector: 'app-recipe-list',
  templateUrl: './recipe-list.component.html',
  styleUrls: ['./recipe-list.component.css'],
  standalone: false
})
export class RecipeListComponent implements OnInit {
  recetas: Receta[] = [];

  constructor(private recetaService: RecetaService) {}

  ngOnInit(): void {
    this.recetas = this.recetaService.getRecetas();
  }
}
