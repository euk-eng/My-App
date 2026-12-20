import { Component } from "@angular/core";
import { ItemEventData } from "@nativescript/core";
import { RouterExtensions } from "@nativescript/angular";

export interface NoticiaItem {
  id: number;
  titulo: string;
  resumen: string;
  imagen: string;
}

@Component({
  selector: "ns-lista-noticias",
  templateUrl: "./lista-noticias.component.html",
  styleUrls: ["./lista-noticias.component.css"]
})
export class ListaNoticiasComponent {
  noticias: NoticiaItem[] = [
    {
      id: 1,
      titulo: "Lanzamiento NativeScript 9",
      resumen: "Novedades en runtime y tooling.",
      imagen: "res://icon"
    },
    {
      id: 2,
      titulo: "Ruteo modular en Angular",
      resumen: "Separacion con forRoot y forChild.",
      imagen: "res://icon"
    }
  ];

  constructor(private routerExtensions: RouterExtensions) {}

  onItemTap(args: ItemEventData): void {
    const noticia = this.noticias[args.index];
    this.routerExtensions.navigate(["/noticias/detalle"], {
      state: { noticia }
    });
  }
}
