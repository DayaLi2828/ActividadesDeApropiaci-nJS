//EJERCICIO 5
//PEDIMOS AL USUARIO QUE INGRESE UNA TEMPERATURA EN GRADOS CELSIUS
let temperatura = parseFloat(prompt("Ingrese una temperatura en grados Celsius"));
//SE HACE LA CONVERSION DE CELSIUS A FAHRENHEIT
let F = (temperatura * 9 / 5) + 32; 
//SE IMPRIME EN PANTALLA LA TEMPERATURA EN FAHRENHEIT
alert("La temperatura en grados Fahrenheit es: " + F);