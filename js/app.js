    document.addEventListener("DOMContentLoaded", function () {
    const registroForm = document.getElementById("registroProveedorForm");
    const loginForm = document.getElementById("loginForm");

    if (registroForm) {
        registroForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const proveedor = {
            ruc: document.getElementById("ruc").value,
            razonSocial: document.getElementById("razonSocial").value,
            nombreComercial: document.getElementById("nombreComercial").value,
            correo: document.getElementById("correo").value,
            telefono: document.getElementById("telefono").value,
            usuario: document.getElementById("usuarioRegistro").value,
            password: document.getElementById("passwordRegistro").value
        };

        localStorage.setItem("proveedorCasaEuropa", JSON.stringify(proveedor));

        alert("Proveedor registrado correctamente.");
        window.location.href = "login.html";
        });
    }

    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const usuario = document.getElementById("usuario").value;
        const password = document.getElementById("password").value;

        const proveedorGuardado = JSON.parse(localStorage.getItem("proveedorCasaEuropa"));

        if (!proveedorGuardado) {
            alert("No existe proveedor registrado. Regístrese primero.");
            return;
        }

        if (usuario === proveedorGuardado.usuario && password === proveedorGuardado.password) {
            localStorage.setItem("sesionActiva", "true");
            alert("Bienvenido al Portal de Proveedores Casa Europa.");
            window.location.href = "dashboard.html";
        } else {
            alert("Usuario o contraseña incorrectos.");
        }
        });
    }

    actualizarDashboard();
    });

    function actualizarDashboard() {
    const totalCitas = document.getElementById("totalCitas");
    const citasPendientes = document.getElementById("citasPendientes");

    if (totalCitas && citasPendientes) {
        const citas = JSON.parse(localStorage.getItem("citasCasaEuropa")) || [];

        totalCitas.textContent = citas.length;
        citasPendientes.textContent = citas.filter(cita => cita.estado === "Registrada").length;
    }
    }

        const passwordInput = document.getElementById("password");
    const togglePassword = document.getElementById("togglePassword");

    if (passwordInput && togglePassword) {
    togglePassword.addEventListener("click", () => {
        const passwordVisible = passwordInput.type === "text";

        passwordInput.type = passwordVisible ? "password" : "text";
        togglePassword.textContent = passwordVisible ? "👁" : "🙈";
        togglePassword.setAttribute(
        "aria-label",
        passwordVisible ? "Mostrar contraseña" : "Ocultar contraseña"
        );
    });
    }