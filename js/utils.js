
//Funções utilitárias
export const obterElemento = (id) => document.getElementById(id);

export const valorNegativo = (valor) => valor < 0;

export const formataMoeda = (valor) => valor.toFixed(2).replace('.', ',');

export const limparCampos = () => obterElemento('valor').value = '';