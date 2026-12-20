export interface Opinion {
  usuario: string;
  comentario: string;
  puntaje: number;
  votos: number;
}

export interface Hotel {
  id: number;
  nombre: string;
  imagen: string;
  opiniones: Opinion[];
}
