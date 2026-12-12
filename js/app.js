
//Modularização (ES Modules)
import { Categoria, ListaGastosPorCategoria } from "./class.js";
import { valorNegativo, atualizarInterface } from "./utils.js";

//POO
const gastosPorCategoria = new ListaGastosPorCategoria(
    new Categoria("alimentacao"),
    new Categoria("lazer"),
    new Categoria("transporte"),
    new Categoria("outros")
);

//Manipulação do DOM
const formulario = document.querySelector("form");

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const valorInformado = formulario.elements.valor.value;
    const categoriaInformada = formulario.elements.categoria.value;

    if(valorNegativo(valorInformado)){
        alert("Valor inválido. O valor nao pode ser negartivo.");
        return;
    }

    const categoria = gastosPorCategoria.obterCategoriaPorNome(categoriaInformada);

    if (!categoria) {
        alert("Categoria não encontrada.");
        return;
    }
    
    categoria.adicionarValor(valorInformado);    
    
    atualizarInterface(gastosPorCategoria);
    formulario.reset();
})
