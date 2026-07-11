    document.addEventListener("DOMContentLoaded", function () {
    const citaForm = document.getElementById("citaForm");

    if (citaForm) {
        citaForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const citas = JSON.parse(localStorage.getItem("citasCasaEuropa")) || [];

        const nuevaCita = {
            id: "CE-" + String(citas.length + 1).padStart(5, "0"),
            fecha: document.getElementById("fecha").value,
            horario: document.getElementById("horario").value,
            almacen: document.getElementById("almacen").value,
            ordenCompra: document.getElementById("ordenCompra").value,
            bultos: document.getElementById("bultos").value,
            items: document.getElementById("items").value,
            peso: document.getElementById("peso").value,
            transporte: document.getElementById("transporte").value,
            conductor: document.getElementById("conductor").value,
            dniConductor: document.getElementById("dniConductor").value,
            placa: document.getElementById("placa").value,
            observaciones: document.getElementById("observaciones").value,
            estado: "Registrada"
        };

        citas.push(nuevaCita);
        localStorage.setItem("citasCasaEuropa", JSON.stringify(citas));
        localStorage.setItem("citaSeleccionada", JSON.stringify(nuevaCita));

        alert("Cita registrada correctamente. Se generará la constancia de confirmación.");
        window.location.href = "detalle-cita.html";
        });
    }

    cargarTablaCitas();
    cargarDetalleCita();
    });

    function cargarTablaCitas() {
    const tablaCitas = document.getElementById("tablaCitas");

    if (!tablaCitas) return;

    const citas = JSON.parse(localStorage.getItem("citasCasaEuropa")) || [];

    if (citas.length === 0) {
        tablaCitas.innerHTML = `
        <tr>
            <td colspan="8">No existen citas registradas.</td>
        </tr>
        `;
        return;
    }

    tablaCitas.innerHTML = "";

    citas.forEach((cita) => {
        const fila = document.createElement("tr");

        fila.innerHTML = `
        <td>${cita.id}</td>
        <td>${cita.fecha}</td>
        <td>${cita.horario}</td>
        <td>${cita.ordenCompra}</td>
        <td>${cita.almacen}</td>
        <td>${cita.placa}</td>
        <td><span class="status registrada">${cita.estado}</span></td>
        <td>
            <button class="btn btn-primary" onclick="verDetalle('${cita.id}')">Ver PDF</button>
        </td>
        `;

        tablaCitas.appendChild(fila);
    });
    }

    function verDetalle(id) {
    const citas = JSON.parse(localStorage.getItem("citasCasaEuropa")) || [];
    const cita = citas.find(item => item.id === id);

    if (cita) {
        localStorage.setItem("citaSeleccionada", JSON.stringify(cita));
        window.location.href = "detalle-cita.html";
    }
    }

    function cargarDetalleCita() {
    const detalleCita = document.getElementById("detalleCita");

    if (!detalleCita) return;

    const cita = JSON.parse(localStorage.getItem("citaSeleccionada"));

    if (!cita) {
        detalleCita.innerHTML = "<p>No se encontró información de la cita.</p>";
        return;
    }

    const proveedor = JSON.parse(localStorage.getItem("proveedorCasaEuropa")) || {};

    const nombreProveedor = proveedor.razonSocial || "Proveedor registrado";
    const numeroCita = cita.id || "-";

    const textoQR = `
    Portal de Proveedores Casa Europa
    N° Cita: ${numeroCita}
    Proveedor: ${nombreProveedor}
    Fecha: ${cita.fecha}
    Horario: ${cita.horario}
    Almacén: ${cita.almacen}
    Placa: ${cita.placa}
    `;

    const qrUrl = "https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=" + encodeURIComponent(textoQR);

    detalleCita.innerHTML = `
        <div class="constancia-header">
        <div class="constancia-logo">
            <img src="../assets/img/logo-casa-europa.png" alt="Logo Casa Europa">
        </div>

        <div class="constancia-title">
            <h2>Constancia de Cita de Entrega</h2>
            <p>Westphalia Alimentos S.A.C.</p>
            <p><strong>Nombre comercial:</strong> Casa Europa</p>
        </div>
        </div>

        <hr>

        <div class="constancia-body">
        <p><strong>Señores:</strong></p>
        <p class="proveedor-nombre">${nombreProveedor}</p>

        <p>
            Usted tiene una cita para la entrega de mercadería en los almacenes de
            <strong>Westphalia Alimentos S.A.C. - Casa Europa</strong>, según el siguiente detalle:
        </p>

        <table class="constancia-table">
            <tr>
            <td><strong>Fecha:</strong></td>
            <td>${cita.fecha}</td>
            </tr>

            <tr>
            <td><strong>Hora:</strong></td>
            <td>${cita.horario}</td>
            </tr>

            <tr>
            <td><strong>Número de cita:</strong></td>
            <td>${numeroCita}</td>
            </tr>

            <tr>
            <td><strong>Almacén de entrega:</strong></td>
            <td>${cita.almacen}</td>
            </tr>

            <tr>
            <td><strong>Peso:</strong></td>
            <td>${cita.peso} KG</td>
            </tr>

            <tr>
            <td><strong>Cantidad de bultos:</strong></td>
            <td>${cita.bultos}</td>
            </tr>

            <tr>
            <td><strong>Empresa de transporte:</strong></td>
            <td>${cita.transporte}</td>
            </tr>

            <tr>
            <td><strong>Conductor:</strong></td>
            <td>${cita.conductor}</td>
            </tr>

            <tr>
            <td><strong>DNI conductor:</strong></td>
            <td>${cita.dniConductor}</td>
            </tr>

            <tr>
            <td><strong>Placa:</strong></td>
            <td>${cita.placa}</td>
            </tr>
        </table>

        <div class="constancia-qr">
            <img src="${qrUrl}" alt="Código QR de la cita">
            <p>Validación de cita</p>
        </div>

        <p class="constancia-footer">
            El proveedor deberá imprimir esta constancia y presentarla en almacén
            al momento de la entrega de mercadería.
        </p>
        </div>
    `;
    }

    detalleCita.innerHTML = `
        <h2>Constancia de Cita de Entrega</h2>

        <p><strong>Empresa:</strong> Westphalia Alimentos S.A.C.</p>
        <p><strong>Nombre Comercial:</strong> Casa Europa</p>
        <hr><br>

        <p><strong>N° de Cita:</strong> ${cita.id}</p>
        <p><strong>Proveedor:</strong> ${proveedor.razonSocial || "Proveedor registrado"}</p>
        <p><strong>RUC:</strong> ${proveedor.ruc || "-"}</p>
        <p><strong>Correo:</strong> ${proveedor.correo || "-"}</p>
        <br>

        <p><strong>Fecha de entrega:</strong> ${cita.fecha}</p>
        <p><strong>Horario:</strong> ${cita.horario}</p>
        <p><strong>Almacén:</strong> ${cita.almacen}</p>
        <p><strong>Orden de Compra:</strong> ${cita.ordenCompra}</p>
        <p><strong>Cantidad de bultos:</strong> ${cita.bultos}</p>
        <p><strong>Cantidad de ítems:</strong> ${cita.items}</p>
        <p><strong>Peso aproximado:</strong> ${cita.peso} KG</p>cargarDetalleCita
        <br>

        <p><strong>Empresa de transporte:</strong> ${cita.transporte}</p>
        <p><strong>Conductor:</strong> ${cita.conductor}</p>
        <p><strong>DNI conductor:</strong> ${cita.dniConductor}</p>
        <p><strong>Placa:</strong> ${cita.placa}</p>
        <p><strong>Estado:</strong> ${cita.estado}</p>
        <br>

        <p><strong>Observaciones:</strong> ${cita.observaciones || "Sin observaciones"}</p>

        <br>
        <p>
        El proveedor deberá imprimir esta constancia y presentarla en almacén
        al momento de la entrega de mercadería.
        </p>
    `;
    }