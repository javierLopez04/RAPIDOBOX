const fechaHoy = new Date();
const opciones = { day: "2-digit", month: "2-digit", year: "numeric" };
document.getElementById("fecha").textContent = fechaHoy.toLocaleDateString("es-ES", opciones);

let envios = JSON.parse(localStorage.getItem('envios')) || [];

function guardarEnvios() {
    localStorage.setItem('envios', JSON.stringify(envios));
}

function mostrarEnvios() {
    const lista = document.getElementById('listaEnvios');
    lista.innerHTML = '';
    envios.forEach((envio, index) => {
        const div = document.createElement("div");
        div.className = "card";
        div.innerHTML = `
            <span><b>${envio.cliente}</b> - ${envio.direccion} - Estado: <b>${envio.estado}</b></span>
            <div class="actions">
                <button onclick="editarEnvio(${index})"><i class="fa-solid fa-pencil"></i></button>
                <button onclick="eliminarEnvio(${index})"><i class="fa-solid fa-trash"></i></button>
                <button onclick="cambiarEstadoEnvio(${index})"><i class="fa-solid fa-rotate"></i></button>
            </div>
        `;
        lista.appendChild(div);
    });
}

function agregarEnvio() {
    const nombre = document.getElementById('nombreCliente').value;
    const direccion = document.getElementById('direccionDestino').value;

    if (nombre && direccion) {
        envios.push({ cliente: nombre, direccion, estado: 'Programado' });
        guardarEnvios();
        mostrarEnvios();
        document.getElementById('nombreCliente').value = '';
        document.getElementById('direccionDestino').value = '';
    }
}

function eliminarEnvio(index) {
    envios.splice(index, 1);
    guardarEnvios();
    mostrarEnvios();
}

function editarEnvio(index) {
    const envio = envios[index];
    const nuevoCliente = prompt('Nuevo nombre del cliente:', envio.cliente);
    const nuevaDireccion = prompt('Nueva dirección:', envio.direccion);
    if (nuevoCliente && nuevaDireccion) {
        envios[index] = {envio, cliente: nuevoCliente, direccion: nuevaDireccion };
        guardarEnvios();
        mostrarEnvios();
    }
}

function cambiarEstadoEnvio(index) {
    const estados = ['Programado', 'En tránsito', 'Entregado'];
    const envio = envios[index];
    const siguiente = (estados.indexOf(envio.estado) + 1) % estados.length;
    envio.estado = estados[siguiente];
    guardarEnvios();
    mostrarEnvios();
}


let vehiculos = JSON.parse(localStorage.getItem('vehiculos')) || [];

function guardarVehiculos() {
    localStorage.setItem('vehiculos', JSON.stringify(vehiculos));
}

function mostrarVehiculos() {
    const lista = document.getElementById('listaVehiculos');
    lista.innerHTML = '';
    vehiculos.forEach((vehiculo, index) => {
        const div = document.createElement("div");
        div.className = "card";
        div.innerHTML = `
            <span><b>${vehiculo.tipo}</b> - ${vehiculo.placa} - Estado: <b>${vehiculo.estado}</b></span>
            <div class="actions">
                <button onclick="editarVehiculo(${index})"><i class="fa-solid fa-pencil"></i></button>
                <button onclick="eliminarVehiculo(${index})"><i class="fa-solid fa-trash"></i></button>
                <button onclick="cambiarEstadoVehiculo(${index})"><i class="fa-solid fa-rotate"></i></button>
            </div>
        `;
        lista.appendChild(div);
    });
}

function agregarVehiculo() {
    const tipo = document.getElementById('tipoVehiculo').value;
    const placa = document.getElementById('placaVehiculo').value;
    if (tipo && placa) {
        vehiculos.push({ tipo, placa, estado: 'Disponible' });
        guardarVehiculos();
        mostrarVehiculos();
        document.getElementById('tipoVehiculo').value = '';
        document.getElementById('placaVehiculo').value = '';
    }
}

function eliminarVehiculo(index) {
    vehiculos.splice(index, 1);
    guardarVehiculos();
    mostrarVehiculos();
}

function editarVehiculo(index) {
    const vehiculo = vehiculos[index];
    const nuevoTipo = prompt("Nuevo tipo de vehículo:", vehiculo.tipo);
    const nuevaPlaca = prompt("Nueva placa:", vehiculo.placa);
    if (nuevoTipo && nuevaPlaca) {
        vehiculos[index] = { vehiculo, tipo: nuevoTipo, placa: nuevaPlaca };
        guardarVehiculos();
        mostrarVehiculos();
    }
}

function cambiarEstadoVehiculo(index) {
    const estados = ['Disponible', 'En uso', 'Mantenimiento'];
    const vehiculo = vehiculos[index];
    const siguiente = (estados.indexOf(vehiculo.estado) + 1) % estados.length;
    vehiculo.estado = estados[siguiente];
    guardarVehiculos();
    mostrarVehiculos();
}


mostrarEnvios();
mostrarVehiculos();
