import { Component, OnInit } from "@angular/core";
import { ApplicationSettings } from "@nativescript/core";
import { RouterExtensions } from "@nativescript/angular";

@Component({
  selector: "ns-editar-nombre",
  templateUrl: "./editar-nombre.component.html"
})
export class EditarNombreComponent implements OnInit {
  nombreUsuario = "";
  errorMensaje = "";

  constructor(private routerExtensions: RouterExtensions) {}

  ngOnInit(): void {
    this.nombreUsuario = ApplicationSettings.getString("nombreUsuario", "Invitado");
  }

  guardarNombre(): void {
    const limpio = (this.nombreUsuario || "").trim();
    if (!limpio) {
      this.errorMensaje = "El nombre de usuario es obligatorio.";
      return;
    }
    if (limpio.length < 3) {
      this.errorMensaje = "Ingresa al menos 3 caracteres.";
      return;
    }

    this.errorMensaje = "";
    ApplicationSettings.setString("nombreUsuario", limpio);
    this.routerExtensions.navigate(["/settings"], { clearHistory: true });
  }
}
