import { NgModule } from "@angular/core";
import { Routes } from "@angular/router";
import { NativeScriptRouterModule } from "@nativescript/angular";
import { SettingsComponent } from "./settings.component";
import { EditarNombreComponent } from "./editar-nombre.component";

const routes: Routes = [
  { path: "", component: SettingsComponent },
  { path: "editar-nombre", component: EditarNombreComponent }
];

@NgModule({
  imports: [NativeScriptRouterModule.forChild(routes)],
  exports: [NativeScriptRouterModule]
})
export class SettingsRoutingModule {}
