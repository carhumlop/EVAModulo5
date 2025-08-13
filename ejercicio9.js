let alumno = [];
let nota, nummayor, nummenor,sum=0, prom;
document.write ("Notas del estudiante:");
document.write("<br>")
document.write("</br>")
//LLenado del vector con las notas obtenidas
for (var i=0; i<5; i++){
    alumno [i]= parseFloat(prompt("Ingrese un valor para la nota: [" + (i+1) + "]")) ;
  }

//conocer la nota mas alta
nummayor=alumno[0];
for (var i=1; i<=4; i++){
    if (nummayor <alumno[i]) {
        nummayor=alumno[i];
    } 
 }

 //conocer la nota mas baja
nummenor=alumno[0];
for (var i=1; i<=4; i++){
    if (nummenor > alumno[i]) {
        nummenor=alumno[i];
    } 
 }

//Calcula el promedio de las notas
for (var i=0; i<5; i++){
    sum=sum+alumno[i]; 
 }
prom=sum/5;

//Mostrar las notas almacenadas
for (var i=0; i<5; i++){
    document.write("La nota: " + (i+1) + " obtenida fue: " + alumno[i]); 
    document.write("<br>")
    document.write("</br>")
}

document.write ("La nota mas alta obtenida fue: " + nummayor);
document.write("<br>")
document.write("</br>")
document.write ("La nota mas baja obtenida fue: " + nummenor);
document.write("<br>")
document.write("</br>")
document.write ("El promedio de las notas fue: " + prom);
