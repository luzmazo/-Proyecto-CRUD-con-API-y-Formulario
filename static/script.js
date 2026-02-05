window.onload = function () {
    cargarCelulares();
    cargarClientes();
    cargarProveedores();
};

// --- MANEJO DE CELULARES ---

document.getElementById('form-celulares').addEventListener('submit', function (e) {
    e.preventDefault();
    const id = document.getElementById('cel-id').value;
    const nombre = document.getElementById('cel-nombre').value;
    const gama = document.getElementById('cel-gama').value;

    fetch('/celulares', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, nombre, gama })
    })
    .then(response => response.json())
    .then(() => {
        alert('Celular agregado correctamente');
        document.getElementById('form-celulares').reset();
        cargarCelulares();
    });
});

function cargarCelulares() {
    fetch('/celulares')
        .then(response => response.json())
        .then(data => {
            const lista = document.getElementById('lista-celulares');
            lista.innerHTML = '';
            data.forEach(cel => {
                const item = document.createElement('li');
                item.textContent = `ID: ${cel.id} - ${cel.nombre} (${cel.gama})`;
                
                const btn = document.createElement('button');
                btn.textContent = 'Eliminar';
                btn.onclick = () => eliminarElemento('/celulares', cel.id, cargarCelulares);
                item.appendChild(btn);
                lista.appendChild(item);
            });
        });
}

// --- MANEJO DE CLIENTES ---

document.getElementById('form-clientes').addEventListener('submit', function (e) {
    e.preventDefault();
    const id = document.getElementById('cli-id').value;
    const nombre = document.getElementById('cli-nombre').value;
    const contacto = document.getElementById('cli-contacto').value;

    fetch('/clientes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, nombre, contacto })
    })
    .then(response => response.json())
    .then(() => {
        alert('Cliente registrado');
        document.getElementById('form-clientes').reset();
        cargarClientes();
    });
});

function cargarClientes() {
    fetch('/clientes')
        .then(response => response.json())
        .then(data => {
            const lista = document.getElementById('lista-clientes');
            lista.innerHTML = '';
            data.forEach(cli => {
                const item = document.createElement('li');
                item.textContent = `ID: ${cli.id} - ${cli.nombre} - Tel: ${cli.contacto}`;
                
                const btn = document.createElement('button');
                btn.textContent = 'Eliminar';
                btn.onclick = () => eliminarElemento('/clientes', cli.id, cargarClientes);
                item.appendChild(btn);
                lista.appendChild(item);
            });
        });
}

// --- MANEJO DE PROVEEDORES ---

document.getElementById('form-proveedores').addEventListener('submit', function (e) {
    e.preventDefault();
    const id = document.getElementById('prov-id').value;
    const nombre = document.getElementById('prov-nombre').value;
    const ciudad = document.getElementById('prov-ciudad').value;

    fetch('/proveedores', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, nombre, ciudad })
    })
    .then(response => response.json())
    .then(() => {
        alert('Proveedor añadido');
        document.getElementById('form-proveedores').reset();
        cargarProveedores();
    });
});

function cargarProveedores() {
    fetch('/proveedores')
        .then(response => response.json())
        .then(data => {
            const lista = document.getElementById('lista-proveedores');
            lista.innerHTML = '';
            data.forEach(prov => {
                const item = document.createElement('li');
                item.textContent = `ID: ${prov.id} - ${prov.nombre} (${prov.ciudad})`;
                
                const btn = document.createElement('button');
                btn.textContent = 'Eliminar';
                btn.onclick = () => eliminarElemento('/proveedores', prov.id, cargarProveedores);
                item.appendChild(btn);
                lista.appendChild(item);
            });
        });
}

// --- FUNCIÓN GENÉRICA PARA ELIMINAR ---
function eliminarElemento(endpoint, id, callback) {
    if (!confirm(`¿Eliminar ID: ${id}?`)) return;
    fetch(`${endpoint}/${id}`, { method: 'DELETE' })
        .then(() => {
            alert("Eliminado con éxito");
            callback();
        });
}