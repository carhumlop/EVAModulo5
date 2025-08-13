let suma=0;
document.write ("Multiplos del 3 hasta el 100");
document.write("<br>")
document.write("</br>")
for (let i = 3; i <= 100; i += 3) {
    document.writeln(i);
    suma += i;
}
document.write("<br>")
document.write("</br>")
document.write ("Los Multiplos del 3 hasta el 100 suman: " + suma);