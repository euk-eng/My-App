import { Injectable } from "@angular/core";

// eslint-disable-next-line @typescript-eslint/no-var-requires
const Sqlite = require("nativescript-sqlite");

export interface LogBusqueda {
  id: number;
  texto: string;
}

@Injectable({
  providedIn: "root"
})
export class NoticiasService {
  private readonly dbName = "noticias.db";
  private dbInstance: any = null;

  constructor() {
    this.obtenerLogs((logs) => {
      console.dir(logs);
    });
  }

  getDb(callback: (err: Error | null, db?: any) => void): void {
    if (this.dbInstance) {
      callback(null, this.dbInstance);
      return;
    }

    new Sqlite(this.dbName, (err: Error | null, db: any) => {
      if (err) {
        console.error("Error abriendo SQLite:", err);
        callback(err);
        return;
      }

      db.execSQL(
        "CREATE TABLE IF NOT EXISTS logs (id INTEGER PRIMARY KEY AUTOINCREMENT, texto TEXT)",
        (execErr: Error | null) => {
          if (execErr) {
            console.error("Error creando tabla logs:", execErr);
            callback(execErr);
            return;
          }
          this.dbInstance = db;
          callback(null, db);
        }
      );
    });
  }

  registrarBusqueda(texto: string): void {
    const limpio = (texto || "").trim();
    if (!limpio) {
      return;
    }

    this.getDb((err, db) => {
      if (err || !db) {
        return;
      }
      db.execSQL("INSERT INTO logs (texto) VALUES (?)", [limpio], (insertErr: Error | null) => {
        if (insertErr) {
          console.error("Error insertando en logs:", insertErr);
        }
      });
    });
  }

  obtenerLogs(callback: (filas: LogBusqueda[]) => void): void {
    this.getDb((err, db) => {
      if (err || !db) {
        callback([]);
        return;
      }
      db.all("SELECT id, texto FROM logs ORDER BY id DESC", (queryErr: Error | null, rows: any[]) => {
        if (queryErr) {
          console.error("Error consultando logs:", queryErr);
          callback([]);
          return;
        }
        const mapeados: LogBusqueda[] = (rows || []).map((r) => ({
          id: r[0],
          texto: r[1]
        }));
        callback(mapeados);
      });
    });
  }
}
