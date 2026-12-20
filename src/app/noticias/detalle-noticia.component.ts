import { Component } from "@angular/core";
import { Router } from "@angular/router";
import { RouterExtensions } from "@nativescript/angular";

@Component({
  selector: "ns-detalle-noticia",
  templateUrl: "./detalle-noticia.component.html"
})
export class DetalleNoticiaComponent {
  noticia = {
    id: 0,
    titulo: "Detalle de noticia",
    resumen: "Selecciona un elemento desde la lista.",
    imagen: "res://icon"
  };

  constructor(
    private router: Router,
    private routerExtensions: RouterExtensions
  ) {
    const state = this.router.getCurrentNavigation()?.extras?.state as
      | { noticia?: { id: number; titulo: string; resumen: string; imagen: string } }
      | undefined;
    if (state?.noticia) {
      this.noticia = state.noticia;
    }
  }

  volver(): void {
    this.routerExtensions.back();
  }
}

