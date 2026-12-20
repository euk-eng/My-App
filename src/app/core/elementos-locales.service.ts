import { Injectable } from "@angular/core";

export interface ElementoLista {
  id: number;
  titulo: string;
  resumen: string;
  archivado?: boolean;
}

@Injectable({
  providedIn: "root"
})
export class ElementosLocalesService {
  private activos: ElementoLista[] = [
    { id: 1, titulo: "Elemento 1", resumen: "Mantén presionado para borrar o archivar." },
    { id: 2, titulo: "Elemento 2", resumen: "Prueba el gesto longPress y la animación." },
    { id: 3, titulo: "Elemento 3", resumen: "Gestionado con arreglo local en memoria." }
  ];

  private archivados: ElementoLista[] = [];

  obtenerActivos(): ElementoLista[] {
    return [...this.activos];
  }

  obtenerArchivados(): ElementoLista[] {
    return [...this.archivados];
  }

  borrar(id: number): ElementoLista[] {
    this.activos = this.activos.filter((item) => item.id !== id);
    return this.obtenerActivos();
  }

  archivar(id: number): ElementoLista[] {
    const objetivo = this.activos.find((item) => item.id === id);
    if (objetivo) {
      this.activos = this.activos.filter((item) => item.id !== id);
      this.archivados.unshift({ ...objetivo, archivado: true });
    }
    return this.obtenerActivos();
  }
}
