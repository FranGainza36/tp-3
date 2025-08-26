//7- Escriba un script que muestre la tabla de multiplicar de un número ingresado por pantalla, la creación de la tabla debe ser realizada con una función y mostrar solo los resultados del 1 al 10 del número elegido por el usuario.

/* let numero = +prompt("ingrese un numero")

const tabla = (numero) => {
    for(let i = 1;i <= 10; i++){
        document.write(`<p>${numero} x ${i} : ${numero * i} </p>`);
        <table>
            <thead>
                <td>Multiplicacion</td>
                <td>resultado</td>
            </thead>
            <tbody>
                <td>${numero} + ${i}</td>
                <td>4</td>
            </tbody>
        </table>
    }
}

tabla(numero); */


/* let numero = +prompt("Ingrese un número");

function tabla(numero) {

    document.write("<table border='1' cellpadding='5'>");
    document.write("<thead><tr><th>Multiplicación</th><th>Resultado</th></tr></thead>");
    document.write("<tbody>");

    for (let i = 1; i <= 10; i++) {
        document.write(`<tr><td>${numero} x ${i}</td><td>${numero * i}</td></tr>`);
    }

    document.write("</tbody></table>");
}

tabla(numero); */