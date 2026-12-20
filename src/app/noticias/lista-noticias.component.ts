import { Component, OnInit } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'
import { Page } from '@nativescript/core'
import { NoticiasService, NoticiaItem } from '../core/noticias.service'

@Component({
  selector: 'ns-lista-noticias',
  templateUrl: './lista-noticias.component.html',
})
export class ListaNoticiasComponent implements OnInit {
  noticias: NoticiaItem[] = []
  avisoPlataforma = ''

  constructor(
    private noticiasService: NoticiasService,
    private routerExtensions: RouterExtensions,
    private page: Page
  ) {}

  ngOnInit(): void {
    this.noticias = this.noticiasService.getNoticias()

    if (this.page.android) {
      this.avisoPlataforma = 'Ejecutándose en Android'
    }
  }

  irADetalle(noticia: NoticiaItem): void {
    this.routerExtensions.navigate(['/noticias/detalle'], {
      state: { noticia },
    })
  }
}
