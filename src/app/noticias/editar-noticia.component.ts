import { Component, EventEmitter, Input, Output } from "@angular/core";

export interface NoticiaEdicion {
  titulo: string;
  resumen: string;
}

@Component({
  selector: "ns-editar-noticia",
  templateUrl: "./editar-noticia.component.html"
})
export class EditarNoticiaComponent {
  @Input() titulo = "";
  @Input() resumen = "";
  @Output() guardar = new EventEmitter<NoticiaEdicion>();

  onGuardar(): void {
    const tituloLimpio = (this.titulo || "").trim();
    const resumenLimpio = (this.resumen || "").trim();
    if (!tituloLimpio || tituloLimpio.length < 4 || !resumenLimpio) {
      return;
    }
    this.guardar.emit({ titulo: tituloLimpio, resumen: resumenLimpio });
  }
}
