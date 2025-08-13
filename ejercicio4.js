let potencia = 1;
let exponente = 0;
document.write ("Potencias de 2 menores o iguales a 100:");
document.write("<br>")
document.write("</br>")    
while (potencia <= 100) {
        document.write("2^" + exponente + "=" + potencia);
        exponente++;
        potencia = potencia * 2;
        document.write("<br>")
        document.write("</br>") 
    }