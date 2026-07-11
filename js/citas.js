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

      alert("Cita registrada correctamente.");
      window.location.href = "mis-citas.html";
    });
  }

  cargarTablaCitas();
  cargarDetalleCita();
});

function cargarTablaCitas() {
  const tablaCitas = document.getElementById("tablaCitas");

  if (!tablaCitas) return;

  const citas = JSON.parse(localStorage.getItem("citasCasaEuropa")) || [];

  tablaCitas.innerHTML = "";

  if (citas.length === 0) {
    tablaCitas.innerHTML = `
      <tr>
        <td colspan="8" class="text-center">
          No existen citas registradas.
        </td>
      </tr>
    `;
    return;
  }

  citas.forEach((cita) => {
    const fila = document.createElement("tr");

    fila.innerHTML = `
      <td>${cita.id}</td>
      <td>${cita.fecha}</td>
      <td>${cita.horario}</td>
      <td>${cita.ordenCompra}</td>
      <td>${cita.almacen}</td>
      <td>${cita.placa}</td>
      <td>
        <span class="status registrada">${cita.estado}</span>
      </td>
      <td>
        <button class="btn btn-primary" onclick="verDetalle('${cita.id}')">
          Ver constancia
        </button>
      </td>
    `;

    tablaCitas.appendChild(fila);
  });
}

function verDetalle(id) {
  const citas = JSON.parse(localStorage.getItem("citasCasaEuropa")) || [];
  const cita = citas.find((item) => item.id === id);

  if (!cita) {
    alert("No se encontró la cita seleccionada.");
    return;
  }

  localStorage.setItem("citaSeleccionada", JSON.stringify(cita));
  window.location.href = "detalle-cita.html";
}

function cargarDetalleCita() {
  const detalleCita = document.getElementById("detalleCita");

  if (!detalleCita) return;

  const cita = JSON.parse(localStorage.getItem("citaSeleccionada"));

  if (!cita) {
    detalleCita.innerHTML = `
      <p class="text-center">
        No se encontró información de la cita seleccionada.
      </p>
    `;
    return;
  }

  const proveedor = JSON.parse(localStorage.getItem("proveedorCasaEuropa")) || {};

  const nombreProveedor = proveedor.razonSocial || "Proveedor registrado";
  const numeroCita = cita.id || "-";

  const textoQR = `
Portal de Proveedores Casa Europa
Empresa: Westphalia Alimentos S.A.C.
Nombre Comercial: Casa Europa
Número de Cita: ${numeroCita}
Proveedor: ${nombreProveedor}
Fecha: ${cita.fecha}
Hora: ${cita.horario}
Almacén: ${cita.almacen}
Peso: ${cita.peso} KG
Cantidad de Bultos: ${cita.bultos}
Empresa de Transporte: ${cita.transporte}
Conductor: ${cita.conductor}
DNI Conductor: ${cita.dniConductor}
Placa: ${cita.placa}
  `;

  const qrUrl =
    "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" +
    encodeURIComponent(textoQR);

  detalleCita.innerHTML = `
    <div class="constancia-header">
      <div class="constancia-logo">
        <img src="../assets/img/logo-casa-europa.png" alt="Logo Casa Europa">
      </div>

      <div class="constancia-title">
        <h2>Constancia de Cita de Entrega</h2>
        <p><strong>Westphalia Alimentos S.A.C.</strong></p>
        <p>Nombre comercial: Casa Europa</p>
      </div>
    </div>

    <hr>

    <div class="constancia-body">
      <p><strong>Señores:</strong></p>
      <p class="proveedor-nombre">${nombreProveedor}</p>

      <p class="constancia-texto">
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
        <img src="${qrUrl}" alt="Código QR de validación">
        <p>Código QR de validación de cita</p>
      </div>

      <p class="constancia-footer">
        El proveedor deberá imprimir esta constancia y presentarla en almacén
        al momento de la entrega de mercadería.
      </p>
    </div>
  `;
}