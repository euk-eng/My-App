import { Component, NO_ERRORS_SCHEMA } from "@angular/core";
import { NativeScriptCommonModule, NativeScriptFormsModule } from "@nativescript/angular";

@Component({
  selector: "ns-editar-nombre",
  templateUrl: "./editar-nombre.component.html",
  imports: [NativeScriptCommonModule, NativeScriptFormsModule],
  schemas: [NO_ERRORS_SCHEMA],
})
export class EditarNombreComponent {
  nombreUsuario = "";
  errorMensaje = "";

  guardar(): void {
    const limpio = this.nombreUsuario.trim();
    if (!limpio) {
      this.errorMensaje = "El nombre de usuario es obligatorio.";
      return;
    }
    this.errorMensaje = "";
  }
}
