import { Component, OnInit } from "@angular/core";
import { ApplicationSettings } from "@nativescript/core";
import { RouterExtensions } from "@nativescript/angular";

@Component({
  selector: "ns-settings",
  templateUrl: "./settings.component.html"
})
export class SettingsComponent implements OnInit {
  nombreUsuario = "Invitado";

  constructor(private routerExtensions: RouterExtensions) {}

  ngOnInit(): void {
    this.cargarNombre();
  }

  cargarNombre(): void {
    this.nombreUsuario = ApplicationSettings.getString("nombreUsuario", "Invitado");
  }

  irAEditar(): void {
    this.routerExtensions.navigate(["/settings/editar-nombre"]);
  }
}
