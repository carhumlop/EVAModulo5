let n1, n2, n3, producto, suma ;

n1 = parseFloat (prompt ("Ingrese el primer numero: "));
n2 = parseFloat (prompt("Ingrese el segundo numero: "));
n3 = parseFloat (prompt("Ingrese el tercer numero: "));

if (n1 >=0) {
    producto = n2 * n3;
    document.write ("El primer numero es positivo y el producto de los otros numeros es: " + producto );
}else{
    suma = n2 + n3;
    document.write ("El primer numero es negativo y la suma de los otros numeros es: " + suma );
} //Fin del ciclo if