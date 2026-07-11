    function generarPDF() {
    const contenido = document.getElementById("detalleCita");

    if (!contenido) {
        alert("No se encontró la constancia para imprimir.");
        return;
    }

    document.title = "Constancia de Cita - Casa Europa";
    window.print();
    }