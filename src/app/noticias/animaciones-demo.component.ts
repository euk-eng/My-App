import { AfterViewInit, Component, ElementRef, ViewChild } from "@angular/core";
import { AnimationCurve, Color, View } from "@nativescript/core";

@Component({
  selector: "ns-animaciones-demo",
  templateUrl: "./animaciones-demo.component.html"
})
export class AnimacionesDemoComponent implements AfterViewInit {
  @ViewChild("layout", { static: false }) layoutRef?: ElementRef;
  @ViewChild("tarjeta", { static: false }) tarjetaRef?: ElementRef;

  estadoAnimacion = "Listo para animar";

  ngAfterViewInit(): void {
    // Ejecucion inicial opcional con delay
    this.animarColorConDelay();
  }

  animarColorConDelay(): void {
    const layout = this.layoutRef?.nativeElement as View | undefined;
    if (!layout) {
      return;
    }

    this.estadoAnimacion = "Animando fondo (delay 150ms)...";

    layout
      .animate({
        backgroundColor: new Color("#1976d2"),
        delay: 150,
        duration: 350,
        curve: AnimationCurve.easeInOut
      })
      .then(() =>
        layout.animate({
          backgroundColor: new Color("#ffffff"),
          duration: 350,
          curve: AnimationCurve.easeInOut
        })
      )
      .then(() => {
        this.estadoAnimacion = "Animación de color completada";
      })
      .catch((err) => {
        this.estadoAnimacion = "Error en animación";
        console.error(err);
      });
  }

  animarPropiedadesAnexo(): void {
    const tarjeta = this.tarjetaRef?.nativeElement as View | undefined;
    if (!tarjeta) {
      return;
    }

    this.estadoAnimacion = "Animando escala, rotación y origen...";

    tarjeta.originX = 0.5;
    tarjeta.originY = 0.5;

    tarjeta
      .animate({
        scale: { x: 1.08, y: 1.08 },
        rotate: 6,
        opacity: 0.9,
        duration: 300,
        delay: 100,
        iterations: 1,
        curve: AnimationCurve.cubicBezier(0.2, 0.8, 0.2, 1)
      })
      .then(() =>
        tarjeta.animate({
          scale: { x: 1, y: 1 },
          rotate: 0,
          opacity: 1,
          duration: 300,
          curve: AnimationCurve.easeInOut
        })
      )
      .then(() => {
        this.estadoAnimacion = "Animación del anexo completada";
      })
      .catch((err) => {
        this.estadoAnimacion = "Error en animación del anexo";
        console.error(err);
      });
  }
}
