import { Component, NO_ERRORS_SCHEMA } from '@angular/core'
import { Router } from '@angular/router'
import { RouterExtensions, NativeScriptCommonModule } from '@nativescript/angular'

@Component({
  selector: 'ns-detalle-noticia',
  templateUrl: './detalle-noticia.component.html',
  imports: [NativeScriptCommonModule],
  schemas: [NO_ERRORS_SCHEMA],
})
export class DetalleNoticiaComponent {
  noticia = {
    id: 0,
    titulo: 'Detalle de noticia',
    resumen: 'Selecciona un elemento desde la lista.',
  }

  constructor(
    private router: Router,
    private routerExtensions: RouterExtensions
  ) {
    const state = this.router.getCurrentNavigation()?.extras?.state as
      | { noticia?: { id: number; titulo: string; resumen: string } }
      | undefined
    if (state?.noticia) {
      this.noticia = state.noticia
    }
  }

  volver(): void {
    this.routerExtensions.back()
  }
}
