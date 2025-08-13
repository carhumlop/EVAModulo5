let original = [];
let invertido = [];
    
    // Leer datos para el vector original
    for (let i = 0; i < 5; i++) {
        original[i] = prompt(`Ingrese la cadena ${i+1}:`);
    }
    
    // Copiar en orden inverso
    for (let i = 0; i < 5; i++) {
        invertido[i] = original[4-i];
    }
    
    // Mostrar vector original
    document.write("Vector Original:");
    for (let i = 0; i < 5; i++) {
        document.writeln(original[i]);
    }
    //console.log(original);
    document.write("<br>")
    document.write("</br>")
    document.write("Vector Invertido:");
    for (let i = 0; i < 5; i++) {
        document.writeln(invertido[i]);
    }
    

