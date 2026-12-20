import { Component, OnInit } from "@angular/core";
import { NoticiasService, NoticiaItem } from "../noticias/noticias.service";
import { FavoritosService } from "../favoritos/favoritos.service";

@Component({
  selector: "ns-search",
  templateUrl: "./search.component.html",
})
export class SearchComponent implements OnInit {
  terminoBusqueda = "";
  todasLasNoticias: NoticiaItem[] = [];
  resultados: NoticiaItem[] = [];
  favoritosSet = new Set<string>();

  constructor(
    private noticiasService: NoticiasService,
    private favoritosService: FavoritosService
  ) {}

  ngOnInit(): void {
    this.cargarDatos();
  }

  private cargarDatos(): void {
    const posibles = (this.noticiasService as any).obtenerNoticias?.() ?? (this.noticiasService as any).noticias ?? [];
    this.todasLasNoticias = Array.isArray(posibles) ? posibles : [];
    this.resultados = [...this.todasLasNoticias];

    const favs = (this.favoritosService as any).obtenerFavoritos?.() ?? [];
    if (Array.isArray(favs)) {
      this.favoritosSet = new Set(favs.map((f: any) => (typeof f === "string" ? f : f?.nombre)).filter(Boolean));
    }
  }

  filtrar(): void {
    const q = this.terminoBusqueda.trim().toLowerCase();
    if (!q) {
      this.resultados = [...this.todasLasNoticias];
      return;
    }
    this.resultados = this.todasLasNoticias.filter((item: any) =>
      String(item?.nombre ?? item?.titulo ?? "").toLowerCase().includes(q)
    );
  }

  esFavorito(nombre: string): boolean {
    return this.favoritosSet.has(nombre);
  }

  onTapFavorito(nombre: string): void {
    if (this.favoritosSet.has(nombre)) {
      this.favoritosSet.delete(nombre);
      (this.favoritosService as any).eliminarFavorito?.(nombre);
    } else {
      this.favoritosSet.add(nombre);
      (this.favoritosService as any).agregarAFavoritos?.(nombre);
    }
  }
}
