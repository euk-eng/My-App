import { Component } from "@angular/core";
import { ItemEventData } from "@nativescript/core";
import { RouterExtensions } from "@nativescript/angular";

export interface NoticiaImagenItem {
  id: number;
  titulo: string;
  origen: string;
  imagen: string;
}

@Component({
  selector: "ns-lista-noticias",
  templateUrl: "./lista-noticias.component.html",
  styleUrls: ["./lista-noticias.component.css"]
})
export class ListaNoticiasComponent {
  noticias: NoticiaImagenItem[] = [
    {
      id: 1,
      titulo: "Desde App_Resources",
      origen: "res://logo (recurso nativo Android)",
      imagen: "res://logo"
    },
    {
      id: 2,
      titulo: "Desde URL pública",
      origen: "https://... (descarga de internet)",
      imagen: "https://raw.githubusercontent.com/NativeScript/NativeScript/main/tools/assets/NativeScript-logo.png"
    },
    {
      id: 3,
      titulo: "Desde ruta interna (~/)",
      origen: "~/images/local-demo.png",
      imagen: "~/images/local-demo.png"
    }
  ];

  constructor(private routerExtensions: RouterExtensions) {}

  onItemTap(args: ItemEventData): void {
    const noticia = this.noticias[args.index];
    if (!noticia) {
      return;
    }
    this.routerExtensions.navigate(["/noticias/detalle"], {
      state: { noticia }
    });
  }
}

