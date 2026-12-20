import { Injectable } from '@angular/core';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const Sqlite = require('nativescript-sqlite');

export interface FavoritoItem {
  id: number;
  nombre: string;
}

@Injectable({
  providedIn: 'root',
})
export class FavoritosService {
  private readonly dbName = 'favoritos.db';
  private db: any = null;

  private abrirBD(): Promise<any> {
    return new Promise((resolve, reject) => {
      if (this.db) {
        resolve(this.db);
        return;
      }

      new Sqlite(this.dbName, (err: Error | null, database: any) => {
        if (err || !database) {
          reject(err || new Error('No se pudo abrir favoritos.db'));
          return;
        }

        database.execSQL(
          'CREATE TABLE IF NOT EXISTS favoritos (id INTEGER PRIMARY KEY AUTOINCREMENT, nombre TEXT UNIQUE)',
          (execErr: Error | null) => {
            if (execErr) {
              reject(execErr);
              return;
            }
            this.db = database;
            resolve(database);
          }
        );
      });
    });
  }

  async agregarFavorito(nombreItem: string): Promise<void> {
    const limpio = (nombreItem || '').trim();
    if (!limpio) {
      return;
    }

    const db = await this.abrirBD();
    await new Promise<void>((resolve, reject) => {
      db.execSQL(
        'INSERT OR IGNORE INTO favoritos (nombre) VALUES (?)',
        [limpio],
        (err: Error | null) => (err ? reject(err) : resolve())
      );
    });
  }

  async obtenerFavoritos(): Promise<FavoritoItem[]> {
    const db = await this.abrirBD();
    return new Promise<FavoritoItem[]>((resolve, reject) => {
      db.all(
        'SELECT id, nombre FROM favoritos ORDER BY id DESC',
        (err: Error | null, rows: any[]) => {
          if (err) {
            reject(err);
            return;
          }
          resolve(
            (rows || []).map((row) => ({
              id: row[0],
              nombre: row[1],
            }))
          );
        }
      );
    });
  }

  async eliminarFavorito(nombreItem: string): Promise<void> {
    const db = await this.abrirBD();
    await new Promise<void>((resolve, reject) => {
      db.execSQL(
        'DELETE FROM favoritos WHERE nombre = ?',
        [nombreItem],
        (err: Error | null) => (err ? reject(err) : resolve())
      );
    });
  }
}
