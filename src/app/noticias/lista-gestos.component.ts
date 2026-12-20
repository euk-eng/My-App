import { Component, OnInit } from "@angular/core";
import { Color, Dialogs, GestureEventData, Utils, View } from "@nativescript/core";
import { ElementoLista, ElementosLocalesService } from "../core/elementos-locales.service";

@Component({
  selector: "ns-lista-gestos",
  templateUrl: "./lista-gestos.component.html"
})
export class ListaGestosComponent implements OnInit {
  elementos: ElementoLista[] = [];
  archivadosCount = 0;
  cargando = false;

  constructor(private elementosService: ElementosLocalesService) {}

  ngOnInit(): void {
    this.cargarElementos();
  }

  cargarElementos(): void {
    this.cargando = true;
    Utils.setTimeout(() => {
      this.elementos = this.elementosService.obtenerActivos();
      this.archivadosCount = this.elementosService.obtenerArchivados().length;
      this.cargando = false;
    }, 500);
  }

  onBusyChange(args: any): void {
    this.cargando = Boolean(args?.value ?? args?.object?.busy);
  }

  onLongPressElemento(args: GestureEventData, item: ElementoLista): void {
    const vista = args.object as View;
    const colorOriginal = vista.backgroundColor ?? new Color("#ffffff");
    const colorResaltado = new Color("#ffe082");

    vista.backgroundColor = colorResaltado;

    vista
      .animate({
        backgroundColor: colorOriginal,
        duration: 300,
        delay: 100
      })
      .catch(() => {
        vista.backgroundColor = colorOriginal;
      })
      .then(() => {
        Utils.setTimeout(() => {
          this.mostrarOpciones(item);
        }, 120);
      });
  }

  private mostrarOpciones(item: ElementoLista): void {
    Dialogs.action({
      message: `¿Qué deseas hacer con "${item.titulo}"?`,
      cancelButtonText: "Cancelar",
      actions: ["borrar", "archivar"]
    }).then((opcion) => {
      if (opcion === "borrar") {
        this.elementos = this.elementosService.borrar(item.id);
      } else if (opcion === "archivar") {
        this.elementos = this.elementosService.archivar(item.id);
        this.archivadosCount = this.elementosService.obtenerArchivados().length;
      }
    });
  }
}
