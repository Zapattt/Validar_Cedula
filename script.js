function validarCedula(){

let cedula = document.getElementById("cedula").value.replace(/-/g,"");

if(cedula.length != 11){
document.getElementById("resultado").innerHTML = "CEDULA ES INCORRECTA";
return;
}

let suma = 0;
let alternar = false;

for(let i = cedula.length - 1; i >= 0; i--){

let n = parseInt(cedula.charAt(i));

if(alternar){

n = n * 2;

if(n > 9){
n = n - 9;
}

}

suma += n;
alternar = !alternar;

}

if(suma % 10 == 0){
document.getElementById("resultado").innerHTML = "CEDULA ES CORRECTA";
}
else{
document.getElementById("resultado").innerHTML = "CEDULA ES INCORRECTA";
}

}
