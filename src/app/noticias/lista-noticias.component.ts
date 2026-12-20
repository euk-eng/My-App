import { Component, OnInit } from "@angular/core";
import { isAndroid, Page } from "@nativescript/core";
import { RouterExtensions } from "@nativescript/angular";
import { NoticiasService, Noticia } from "../core/noticias.service";

@Component({
  selector: "ns-lista-noticias",
  templateUrl: "./lista-noticias.component.html",
  styleUrls: ["./lista-noticias.component.css"]
})
export class ListaNoticiasComponent implements OnInit {
  noticias: Noticia[] = [];
  avisoPlataforma = "";

  constructor(
    private noticiasService: NoticiasService,
    private routerExtensions: RouterExtensions,
    private page: Page
  ) {}

  ngOnInit(): void {
    this.noticias = this.noticiasService.obtenerNoticias();
    if (isAndroid || this.page.android) {
      this.avisoPlataforma = "Modo nativo Android activo";
    }
  }

  irADetalle(noticia: Noticia): void {
    this.routerExtensions.navigate(["/noticias/detalle"], {
      state: { noticia }
    });
  }
}
