////

/*
let nombre="7";

console.log(typeof(nombre));                                                                                                                                  
console.log(parseInt(nombre));
*/
/*
const prompt = require('prompt-sync')();

let x = prompt("algo: ");
console.log(x);
let yepa1=1;
let yepa2=1;

if(yepa1>yepa2){
    console.log(yepa1 +" Es mayor a "+yepa2);
}else if(yepa2>yepa1){
    console.log(yepa2+" Es mayor a "+yepa1);
}else{
    console.log(yepa2 +" Es igual a "+yepa1);
}
*/
///Cuando un año es bisiesto

/*divisible entre 4, si es divisible por 100 debe serlo por 400*/
/*
let año = 2024;

if((año%4==0 && año%100!=0) || año%400==0){
    console.log("Año bisiesto");
}else{
    console.log("No es bisiesto");
}
*/
/* OBLIGATORIO EL USO ("use strict";)*/
/*
"use strict";
const prompt = require('prompt-sync')();

let num1=2;
let num2=2;
let num3=1;
 
if(num1>num2 && num1>num3){
    if(num2>num3){
        console.log("El orden es: "+num1+" "+num2+" "+num3)
    } else{
        console.log("El orden es: "+num1+" "+num3+" "+num2)
    }
} else if(num2>num1 && num2>num3){
    if(num1>num3){
        console.log("El orden es: "+num2+" "+num1+" "+num3)
    } else{
        console.log("El orden es: "+num2+" "+num3+" "+num2)
    }
} else if(num3>num1 && num3>num1){
    if(num2>num1){
        console.log("El orden es: "+num3+" "+num2+" "+num1)
    } else{
        console.log("El orden es: "+num3+" "+num1+" "+num2)
    }
}else if(num1==num2&&num1==num3){
    console.log("Todos los numeros son iguales");
} else if(num1==num2){
    console.log(num1+" y "+num2+ " son iguales "+num3);
} else if(num2==num3){
    console.log(num2+" y "+num3+ " son iguales "+num1);
}
*/
// diferenciar si una variable es vocal o consonante
/*
"use strict";
const prompt = require('prompt-sync')();

let vocal = prompt("Introduce una letra: ");
let letra = vocal.toLocaleUpperCase();
if(letra=="A"||letra=="E"||letra=="I"||letra=="O"||letra=="U"){
    console.log("Es vocal: "+letra);
} else {
    console.log("Es una consonante: "+letra);
}
*//*
"use strict";
const prompt = require('prompt-sync')();

let opcion=parseInt(prompt("Dame un dia de la semana(1-7): "));

switch(opcion){
    case 1:
        console.log("Lunes");
    break;

    case 2:
        console.log("Martes");
    break;

    case 3:
        console.log("Miércoles");
    break;

    case 4:
        console.log("Jueves");
    break;

    case 5:
        console.log("Viernes");
    break;

    case 6:
        console.log("Sábado");
    break;

    case 7:
        console.log("Domingo");
    break;
    default:
        console.log("Introduce dato válido")
    break;
}
*/
/*
"use strict";
const prompt = require('prompt-sync')();

let resultado=0;
let num1=parseInt(prompt("Dame primer numero: "));
let num2=parseInt(prompt("Dame segundo numero: "));
console.log("Dame la opcion:\n" +
  " a-Sumar\n" +
  " b-Restar\n" +
  " c-Multiplicar\n" +
  " d-Dividir\n" +
  " e-Módulo\n" +
  " f-Salir");
let opcion=prompt("Introduce opción: ");

switch(opcion){
    case "a":
        resultado=num1+num2;
        console.log("Suma: "+resultado);
    break;

    case "b":
        resultado=num1+num2;
        console.log("Resta: "+resultado);
    break;

    case "c":
        resultado=num1*num2;
        console.log("Multiplicacion: "+resultado);
    break;

    case "d":
        if(num2==0){
            console.log("No se puede dividir entre 0")
        }else{
            resultado=num1/num2;
            console.log("Division: "+resultado);
        }
    break;

    case "e":
        if(num2==0){
            console.log("No se puede dividir entre 0")
        }else{
            resultado=num1%num2;
            console.log("Módulo: "+resultado);
        }
    break;

    case "f":
        console.log("Saliendo...");
    break;

    default:
        console.log("Introduce dato válido");
    break;
}*/
/*
"use strict";
const prompt = require('prompt-sync')();

let opcion=parseInt(prompt("Dame un dia de la semana(1-7): "));
let finde = false;

switch(opcion){
    case 1:
    case 2:
    case 3:
    case 4:
    case 5:
        console.log("Es dia laboral");
    break;

    case 6:
    case 7:
        console.log("Es fin de semana");
    break;
    default:
        console.log("Introduce dato válido")
    break;
}
*/
/*
"use strict";
const prompt = require('prompt-sync')();

let correcta = "hola";
let intento=3;
let prueba = prompt(intento+" Introduce la contraseña: ");


    if(prueba===correcta){
        console.log("Contraseña correcta");
    } else{
        intento--;
        console.log("Contraseña incorrecta numero de intentos restantes: "+intento);
        prueba = prompt(intento+" Introduce la contraseña: ");

        if(prueba===correcta){
            console.log("Contraseña correcta");
        } else{
            intento--;
            console.log("Contraseña incorrecta numero de intentos restantes: "+intento);
            prueba = prompt(intento+" Introduce la contraseña: ");
            if(prueba===correcta){
                console.log("Contraseña correcta");
            } else{
            intento--;            }
            console.log("Contraseña incorrecta numero de intentos restantes: "+intento);
        }
    }
*/
/*
"use strict";
const prompt = require('prompt-sync')();

let palabra = prompt("Dame una palabra para mostrarla invertida: ");
let invertida = "";
if(palabra.length<=5){
    for(let i=palabra.length-1;i>=0;i--){
        invertida = invertida+palabra[i];
    }
    console.log(invertida);
}   else{
    console.log("Introduce una palabra igual o menor a 5");
}
*/
/*
"use strict";
const prompt = require('prompt-sync')();

let palabra = prompt("Dame una palabra para mostrarla invertida: ");
let invertida = "";
if(palabra.length<=5){
    for(let i=palabra.length-1;i>=0;i--){
        invertida = invertida+palabra[i];
    }
    console.log(invertida);
    if(invertida==palabra){
        console.log("Es palindroma");
    }
}   else{
    console.log("Introduce una palabra igual o menor a 5");
}
*/
/// taquilla de cine necesita un programa que calcule el precio de cada entrada dependiendo de la edad del cliente: 
// el programa debe solicitar el nombre y edad y determinar el precio segun:
// los menores de 5 años entrada gratuíta
// 5 a 17 5 euros
// 18 a 64 8 euros
// 64 o mas 6 euros
// mostrará el nombre, la entrada y su edad
// control de errores
/*
"use strict";
const prompt = require('prompt-sync')();

let nombre = prompt("Introduce tu nombre: "); 
let edad = parseInt(prompt("Introduce edad: "));
let precio = 0;


    if(edad>0 && edad<=5){
        console.log("Hola "+nombre+" tu precio de entrada sería: "+precio+" euros.");
    } else if(edad<=17){
        precio=5;
        console.log("Hola "+nombre+" tu precio de entrada sería "+precio+" euros.");
    } else if(edad<=64){
        precio=8;
        console.log("Hola "+nombre+" tu precio de entrada sería "+precio+" euros.");
    } else if(edad<150){
        precio=6;
        console.log("Hola "+nombre+" tu precio de entrada sería "+precio+" euros.");
    } else{
    console.log("Introduce datos válidos");
    }
*/

// cajero automático: se solicita el nombre de usuario y el saldo inicial 250
// nos aparece un menu:
//1.consultar Saldo 2.ingresar dinero 3. retirara dinero 4. Salir
//
//2. solicita una cantidad y la suma al disponible
//3. solicita cantidad y la etira al saldo disponible, no puede ser mayor al salno ni restar negativa
// control de errores


// 2 mods, comision de 2 por cada 100 euros retirados/solicitar codigo pin
/*
"use strict";
const prompt = require('prompt-sync')();

let contrasena = 1234;
let usuario=prompt("Introduce nombre: ");
let pin = parseInt(prompt("Introduce pin: "));
let saldo = 250;

if(contrasena==pin){
    console.log("Hola "+usuario);
    console.log("---BANCO SANTANDER---");
    console.log("1. Consultar saldo");
    console.log("2. Ingresar Saldo");
    console.log("3. Retirar dinero");
    console.log("4. Salir");
    let opcion=parseInt(prompt("Introduce opcion: "));

    switch(opcion){
        case 1:
            console.log("El saldo disponible es: "+saldo);
            break;
        case 2:
            let ingreso = parseInt(prompt("Introduce una cantidad: "));
            if(ingreso<0||ingreso==0){
                console.log("Introduce una cantidad válida");
            } else{
                saldo = saldo+ingreso;
            console.log("Nuevo saldo disponible es: "+saldo);
            }
            break;
        case 3:
            let retiro = parseInt(prompt("Introduce una cantidad: "));
            if(retiro<0||retiro==0||retiro>saldo){
                console.log("Introduce una cantidad válida");
            } else{
                saldo = saldo-retiro;
            console.log("Nuevo saldo disponible es: "+saldo);
            }
            break;
        case 4:
            console.log("Saliendo...");
            break;
        default:
            console.log("Introduce un dato válido");
            break;    
    }
} else{
    console.log("Pin incorrecto");
}
*/
/*
"use strict";
const prompt = require('prompt-sync')();

let nombre = prompt("Introduce nombre: ");
let puntos = parseInt(prompt("Introduce puntos: "));
let enemigos = parseInt(prompt("Introduce enemigos asesinados: "));
let boss = prompt("Boss derrotado?(SI/NO): ");
boss = boss.toLocaleUpperCase();
let jefe = false;
if(boss == "SI" || boss == "SÍ"){
    jefe = true;
}   

if(puntos>1000 || puntos<0 || enemigos<0){
    console.log("Introduce datos válidos");

} else{

    if(enemigos>=20 && jefe==true && puntos>=900){
        console.log("El jugador "+nombre+" ha conseguido el rango: leyenda");

    } else if(enemigos>=10&&puntos>=700){
        console.log(("El jugador "+nombre+" ha conseguido el rango: experto"));
        puntos = 900-puntos;
        if(enemigos<20){
        enemigos = 20-enemigos;
        console.log("Para el siguiente rango hará falta: "+puntos+" puntos y además matar a: "+enemigos+" enemigos más");
        } else{
        console.log("Para el siguiente rango hará falta: "+puntos+" puntos");    
        }

    } else if(puntos>=400){
        console.log(("El jugador "+nombre+" ha conseguido el rango: veterano"));
        puntos = 700-puntos;
        if(enemigos<10){
        enemigos = 10-enemigos;
        console.log("Para el siguiente rango hará falta: "+puntos+" puntos y además matar a: "+enemigos+" enemigos más");
        } else{
        console.log("Para el siguiente rango hará falta: "+puntos+" puntos");    
        }

    } else{
        puntos = 400 - puntos
        console.log(("El jugador "+nombre+" ha conseguido el rango: novato"));
        console.log("Para el siguiente rango hará falta: "+puntos+" puntos");
    }
}
*/
/*
for(let i=10;i>=0;i--){
    console.log(i);
}

for(let i=0;i<=10;i++){
    console.log(i);
}
*/
/*
let rango =[1,9];
let pares = [ ];
let impares= [ ];
let contador = 0;
let conta2 = 0;
for(let i=rango[0];i<=rango[1];i++){
    if(i%2==0){
    pares = pares +i;
    contador++;
    } else{
        impares = impares +i;
        conta2++;       
    }
}

console.log("Impares: "+impares+" Pares: "+pares);
console.log("N de pares: "+contador+" N de impares: "+conta2);
*/
/*
"use strict";
const prompt = require('prompt-sync')();

let cadena = prompt("Pedimos cadena para invertir: ");
let invertida = "";

for (let i=cadena.length-1;i>=0;i--) {
    invertida += cadena[i];
}

console.log(invertida);
*/
/*
"use strict";
const prompt = require('prompt-sync')();

let cadena = prompt("Introduce frase: ");
let mayus = "";

for (let i = 0; i < cadena.length; i++) {
    if (i === 0 || cadena[i - 1] === " ") {
        mayus += cadena[i].toUpperCase();
    } else {
        mayus += cadena[i];
    }
}

console.log(mayus);

*/
/*
Resto   0   1   2   3   4   5   6   7   8   9   10  11
Letra   T   R   W   A   G   M   Y   F   P   D   X   B
Resto   12  13  14  15  16  17  18  19  20  21  22
Letra   N   J   Z   S   Q   V   H   L   C   K   E
*/
/*
"use strict";

let dni = 54428162;

let letra = dni%23;

switch(letra){
    case 0:
        console.log("T");
        break;
    case 1:
        console.log("R");
        break;
    case 2:
        console.log("W");
        break;
    case 3:
        console.log("A");
        break;
    case 4:
        console.log("G");
        break;
    case 5:
        console.log("M");
        break;
    case 6:
        console.log("Y");
        break;
    case 7:
        console.log("F");
        break;
    case 8:
        console.log("P");
        break;
    case 9:
        console.log("D");
        break;
    case 10:
        console.log("X");
        break;
    case 11:
        console.log("B");
        break;
    case 12:
        console.log("N");
        break;
    case 13:
        console.log("J");
        break;
    case 14:
        console.log("Z");
        break;
    case 15:
        console.log("S");
        break;
    case 16:
        console.log("Q");
        break;
    case 17:
        console.log("V");
        break;
    case 18:
        console.log("H");
        break;
    case 19:
        console.log("L");
        break;
    case 20:
        console.log("C");
        break;
    case 21:
        console.log("Q");
        break;
    case 22:
        console.log("E");
        break;
    default:
        console.log("Introduce dato válido");
        break;
}
*/
/*
"use strict";
const prompt = require('prompt-sync')();

let vocales = 0;
let consonantes = 0;
let numeros = 0;
let opcion = "";

while (opcion !== "0") {
    opcion = prompt("0 para salir-Introduce elemento: ");

    let resultado = opcion.toUpperCase();

    if (resultado >= "1" && resultado <= "9") {
        numeros++;
    } else if (resultado === "A" || resultado === "E" || resultado === "I" || resultado === "O" || resultado === "U") {
        vocales++;
    } else if (resultado >= "A" && resultado <= "Z") {
        consonantes++;
    }
}

console.log("Vocales: "+vocales);
console.log("Consonantes: "+consonantes);
console.log("Numeros: "+numeros);
*/
/*
"use strict"
const prompt = require('prompt-sync')();

let cadena=prompt("Dame una cadena: ");
let cadenasin = "";

for(let i=0;i<cadena.length;i++){
    if(cadena[i]!=" "){
        cadenasin=cadenasin+cadena[i];
    }
}
    console.log(cadenasin);
*/

/*
"use strict"
const prompt = require('prompt-sync')();

let dato= prompt("Introduce el dato: ");
let cubo= parseInt(prompt("Introduce lado: "));

for (let i=0;i<cubo;i++){
    let linea = "";
    for (let j=0;j<cubo;j++){
        linea = linea+dato;
    }
    console.log(linea);

}
*/
/*
"use strict"
const prompt = require('prompt-sync')();

let dato = prompt("Introduce el dato: ");
let cubo = parseInt(prompt("Introduce lado: "));

for (let i = 0; i < cubo; i++) {
    let linea = "";
    
    for (let j = 0; j < cubo; j++){
        if (i==0 || i==cubo-1 || j==0 || j==cubo-1){
            linea += dato;
        } else {
            linea += " ";
        }
    }  
    console.log(linea);
}
*/
/*
"use strict"
const prompt = require('prompt-sync')();
let opcion=1;
let saldo=1000;

do{
    console.log("---Menu---");
    console.log("1. Ingresar dinero");
    console.log("2. Retirar dinero");
    console.log("3. Consulta saldo");
    console.log("0---Salir---");
    opcion=parseInt(prompt("Introduce opción: "));

    switch(opcion){
        case 0:
            console.log("Saliendo...");
            break;
        case 1:
            let yepa=false;
            while(yepa!=true){
                let ingreso=parseInt(prompt("Dinero a ingresar: "));
                if(ingreso<=0){
                    console.log("Valor invalido");
                } else{
                    saldo=saldo+ingreso;
                    console.log("Dinero total: "+saldo);
                    yepa=true;
                }
            }
            break;
        case 2:
            let centinela=false;
            while(centinela!=true){
                let retirar=parseInt(prompt("Dinero a retirar: "));
                if(retirar>saldo||retirar<0){
                    console.log("Valor invalido");
                } else{
                    saldo=saldo-retirar;
                    console.log("Dinero total: "+saldo);
                    centinela=true;
                }
            }
            break;
        case 3:
            console.log("Saldo: "+saldo);
            break;
        default:
                console.log("Introduce dato valido");
            break;
    }

}while(opcion!=0)

/*

if(condicion){

} else{
    }
switch(condicion){
    case:
        break;
    default:
        break;
}

for(let i=0;i<longitud;i++){
console.log(i);
}
while(){

}

do{

} while(){

}
*/
/*
let numeros=[3,4,5];
let pares=[];
let impares=[];

for(let i=0;i<numeros.length;i++){
    if(numeros[i]%2==0){
        pares=pares+numeros[i];
    } else{
        impares=impares+numeros[i];
    }
}
console.log("Numeros pares: "+pares);
console.log("Numeros impares: "+impares);
*/
