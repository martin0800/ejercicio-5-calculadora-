let pantalla = document.getElementById("pantalla");

function agregar(valor){
    pantalla.value += valor;
}

function calcular(){
    pantalla.value = eval(pantalla.value);
}

function limpiar(){
    pantalla.value = "";
}