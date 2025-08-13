let hora24 = parseInt(prompt("Ingrese la hora en formato 24h (0-23):"));
let hora12;
let periodo;

if (hora24 === 0) {
    hora12 = 12;
    periodo = "a.m.";
} else if (hora24 === 12) {
    hora12 = 12;
    periodo = "p.m.";
} else if (hora24 > 12) {
    hora12 = hora24 - 12;
    periodo = "p.m.";
} else {
    hora12 = hora24;
    periodo = "a.m.";
}

document.write(hora24 + ":00 en formato 24h equivale a: " + hora12 + ":00" +periodo);

