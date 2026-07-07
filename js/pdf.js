    function generarPDF() {
    const contenido = document.getElementById("detalleCita");

    if (!contenido) {
        alert("No se encontró la constancia para imprimir.");
        return;
    }

    window.print();
    }