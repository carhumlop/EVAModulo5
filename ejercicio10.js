var filas = parseInt(prompt("Ingrese el numero deseado para las filas: "));
var columnas = parseInt(prompt("Ingrese el numero deseado para las columnas: "));

let matriz =[]; //declaracion de la matriz vacia
let sumaFilas=0; //Inicializa la variable para sumar los elementos de cada fila
let sumaColumnas=0; //Inicializa la variable para sumar los elementos de cada columna

//Llenado de la matriz
for (var i=0; i<filas; i++){
    matriz [i]=[]; //Inicializa el vetor que va en cada fila
    for (var j=0; j<columnas; j++){
      matriz [i][j]= parseInt(prompt("Ingrese un valor para la posicion: [" +i + "]"+ "["+ j+ "]")) ;
    }
}

//Mostrar la matriz en pantalla
document.write ("Matriz que ingreso el usuario")
document.write ("<table border = ´1´ >"); //Crea una tabla con borde de ancho uno
for (var i=0; i<filas; i++){
    document.write("<tr>"); //Crea una fila con codigo html
    for (var j=0; j<columnas; j++){
        document.write("<td>"+ matriz[i][j]+"</td"); //Crea una columna con codigo html
    }
    document.write("</tr>");
}
document.write("</table>");

// imprime el valor de la suma de las filas de la matriz
for (var i = 0; i < filas; i++) {
    sumaFilas=0;
    for (var j = 0; j < columnas; j++) {
        sumaFilas += matriz[i][j];
    }
    document.write("<br> La suma de la fila "+(i+1)+" es: "+sumaFilas+"<br>");
}

//imprime la suma de las columnas de la matriz
for (var j = 0; j < columnas; j++) { 
    sumaColumnas=0;
    for (var i = 0; i < filas; i++) {
        sumaColumnas += matriz[i][j];
    }
    document.write("<br> la suma de la columna "+(j+1)+" es: "+sumaColumnas+"<br>");
}
