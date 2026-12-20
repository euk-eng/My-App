import { NgModule, NO_ERRORS_SCHEMA } from "@angular/core";
import { NativeScriptCommonModule } from "@nativescript/angular";
import { NoticiasRoutingModule } from "./noticias-routing.module";
import { ListaNoticiasComponent } from "./lista-noticias.component";
import { DetalleNoticiaComponent } from "./detalle-noticia.component";

@NgModule({
  imports: [
    NativeScriptCommonModule,
    NoticiasRoutingModule
  ],
  declarations: [
    ListaNoticiasComponent,
    DetalleNoticiaComponent
  ],
  schemas: [NO_ERRORS_SCHEMA]
})
export class NoticiasModule {}
