let num1 = parseInt (prompt ("Ingrese el primer numero: "));
let num2 = parseInt (prompt("Ingrese el segundo numero: "));
let num3 = parseInt (prompt("Ingrese el tercer numero: "));

if (num1 === (num2 + num3) ) {
    document.write ("La suma de los numeros:  " + num2 + "+" + num3 + " coincide con el primer numero ingresado: " + num1 );
}else{
    if (num2 === (num1 + num3) ) {
        document.write ("La suma de los numeros:  " + num1 + "+" + num3 + " coincide con el segundo numero ingresado: " + num2 );
    }else{
        if (num3 === (num1 + num2) ) {
            document.write ("La suma de los numeros:  " + num1 + "+" + num2 + " coincide con el tercer numero ingresado: " + num3 );   
        }else{
            document.write ("La suma de los numeros no coinciden:  " + num1 + "+" + num2 +"+"+ num3 );
        } //fin del ciclo if    
    }//fin del ciclo if    
} //Fin del ciclo if