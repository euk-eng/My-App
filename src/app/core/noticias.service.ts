import { Injectable } from '@angular/core'

export interface NoticiaItem {
  id: number
  titulo: string
  resumen: string
}

@Injectable()
export class NoticiasService {
  private readonly noticias: NoticiaItem[] = [
    {
      id: 1,
      titulo: 'Lanzamiento NativeScript 9',
      resumen: 'Novedades en runtime y tooling.',
    },
    {
      id: 2,
      titulo: 'Ruteo modular en Angular',
      resumen: 'Separacion con forRoot y forChild.',
    },
  ]

  getNoticias(): NoticiaItem[] {
    return this.noticias;
  }
}
