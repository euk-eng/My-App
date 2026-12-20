import { NgModule } from "@angular/core";
import { Routes } from "@angular/router";
import { NativeScriptRouterModule } from "@nativescript/angular";
import { ListaNoticiasComponent } from "./lista-noticias.component";
import { DetalleNoticiaComponent } from "./detalle-noticia.component";

const routes: Routes = [
  { path: "", component: ListaNoticiasComponent },
  { path: "detalle", component: DetalleNoticiaComponent }
];

@NgModule({
  imports: [NativeScriptRouterModule.forChild(routes)],
  exports: [NativeScriptRouterModule]
})
export class NoticiasRoutingModule {}
