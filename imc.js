function calculo() {
    var peso = parseFloat(document.getElementById("peso").value);
    var estatura = parseFloat(document.getElementById("Estatura").value);   
    var imc = peso / (estatura * estatura);
    imc = imc.toFixed(2);

    var resultado = ""; 
    if (imc < 18.5) {
        resultado = "Bajo peso";
    } else if (imc >= 18.5 && imc < 24.9) {
        resultado = "Peso normal";
    }
    else if (imc >= 25 && imc < 29.9) {
        resultado = "Sobrepeso";
    }
    else {
        resultado = "Obesidad";
    }
    alert("Su IMC es: " + imc + " - " + resultado);
}