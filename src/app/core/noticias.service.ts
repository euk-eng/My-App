import { Injectable } from "@angular/core";

export interface Noticia {
  id: number;
  titulo: string;
  resumen: string;
}

@Injectable()
export class NoticiasService {
  private readonly items: Noticia[] = [
    { id: 1, titulo: "Arquitectura modular en Angular", resumen: "Separacion por features y rutas hijas." },
    { id: 2, titulo: "Estilos nativos en Android e iOS", resumen: "Uso de hojas especificas y recursos en App_Resources." }
  ];

  obtenerNoticias(): Noticia[] {
    return this.items;
  }
}
