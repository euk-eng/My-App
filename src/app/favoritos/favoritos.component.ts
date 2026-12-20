import { Component, OnInit } from '@angular/core';
import { Page } from '@nativescript/core';
import { FavoritoItem, FavoritosService } from '../core/favoritos.service';

@Component({
  standalone: false,
  selector: 'ns-favoritos',
  templateUrl: './favoritos.component.html',
})
export class FavoritosComponent implements OnInit {
  favoritos: FavoritoItem[] = [];

  constructor(
    private favoritosService: FavoritosService,
    private page: Page
  ) {}

  async ngOnInit(): Promise<void> {
    await this.cargarFavoritos();
    this.page.on('navigatedTo', () => {
      void this.cargarFavoritos();
    });
  }

  async cargarFavoritos(): Promise<void> {
    this.favoritos = await this.favoritosService.obtenerFavoritos();
  }

  async quitar(nombre: string): Promise<void> {
    await this.favoritosService.eliminarFavorito(nombre);
    await this.cargarFavoritos();
  }
}
