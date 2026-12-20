import {
  FavoritosActionTypes,
  LeerAhoraAction,
  CargarLeerAhoraAction,
  EstablecerLeerAhoraAction,
} from "./favoritos.actions";
import {
  favoritosReducer,
  initialFavoritosState,
} from "./favoritos.reducer";

describe("Favoritos Actions", () => {
  it("debe crear LeerAhoraAction con su type y payload", () => {
    const action = new LeerAhoraAction("Noticia de prueba");
    expect(action.type).toBe(FavoritosActionTypes.LeerAhora);
    expect(action.payload).toBe("Noticia de prueba");
  });

  it("debe crear CargarLeerAhoraAction y EstablecerLeerAhoraAction", () => {
    const cargar = new CargarLeerAhoraAction();
    const establecer = new EstablecerLeerAhoraAction(["A", "B"]);
    expect(cargar.type).toBe(FavoritosActionTypes.CargarLeerAhora);
    expect(establecer.type).toBe(FavoritosActionTypes.EstablecerLeerAhora);
    expect(establecer.payload).toEqual(["A", "B"]);
  });
});

describe("favoritosReducer", () => {
  it("debe devolver el estado inicial ante una acción desconocida", () => {
    const estado = favoritosReducer(undefined, { type: "DESCONOCIDA" } as any);
    expect(estado).toEqual(initialFavoritosState);
  });

  it("debe agregar un texto a leerAhoraList con LeerAhoraAction sin mutar el estado previo", () => {
    const previo = { leerAhoraList: ["Inicial"] };
    const siguiente = favoritosReducer(previo, new LeerAhoraAction("Nueva nota"));

    expect(siguiente.leerAhoraList).toEqual(["Inicial", "Nueva nota"]);
    expect(previo.leerAhoraList).toEqual(["Inicial"]);
  });

  it("no debe duplicar elementos ni guardar cadenas vacías en LeerAhoraAction", () => {
    const previo = { leerAhoraList: ["Repetida"] };
    const duplicado = favoritosReducer(previo, new LeerAhoraAction("Repetida"));
    const vacio = favoritosReducer(previo, new LeerAhoraAction("   "));

    expect(duplicado).toBe(previo);
    expect(vacio).toBe(previo);
  });

  it("debe reemplazar y deduplicar la lista con EstablecerLeerAhoraAction", () => {
    const resultado = favoritosReducer(
      initialFavoritosState,
      new EstablecerLeerAhoraAction(["Uno", "Dos", "Uno"])
    );
    expect(resultado.leerAhoraList).toEqual(["Uno", "Dos"]);
  });
});
