export class Categoria {
    // Encapsulamento com campos privados
    #nome;
    #valor;
    constructor(nome){
        this.#nome = nome;
        this.#valor = 0;
    }

    //Uso de Getters
    get valor() {
        return this.#valor;
    }

    get nome() {
        return this.#nome;
    }

    //Manipulação de estado
    adiconarValor(valor){
        this.#valor += parseFloat(valor);
    }
}