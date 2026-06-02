const display = document.getElementById("display");
const soma = document.getElementById("btn-add");
const subtracao = document.getElementById("btn-sub");
const multiplicacao = document.getElementById("btn-mul");
const divisao = document.getElementById("btn-div");

function adicionar(input){
    display.value += input;
}

function limpar(){
    display.value = "";
}

function calcular(){
    display.value = eval(display.value)
}

function apagar(){
    display.value = display.value.slice(0,-1);
}

function inverter(){
    display.value = eval(display.value*(-1) );
}