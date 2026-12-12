
//Modularização (ES Modules)
import { Categoria, ListaGastosPorCategoria } from "./class.js";

//POO
const gastosPorCategoria = new ListaGastosPorCategoria(
    new Categoria("Alimentação"),
    new Categoria("Lazer"),
    new Categoria("Transporte"),
    new Categoria("Outros")
);
