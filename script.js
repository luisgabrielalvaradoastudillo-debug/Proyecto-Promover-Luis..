// SIMULACIÓN DE BASE DE DATOS LOCAL
let myStore = {
    name: "Tienda Alpha",
    products: [
        { id: 1, name: "Sable de Luz v4", price: 1200, stock: 5, sales: 24 },
        { id: 2, name: "Capa de Sigilo", price: 850, stock: 12, sales: 15 },
        { id: 3, name: "Botas Gravitatorias", price: 300, stock: 20, sales: 8 }
    ],
    orders: [
        { id: "#ORD-9921", customer: "John Doe", total: 1200, status: "Pagado" },
        { id: "#ORD-9922", customer: "Sarah Connor", total: 300, status: "Enviado" }
    ],
    customers: [
        { name: "John Doe", email: "john@nebula.com", city: "Neo-Tokyo" },
        { name: "Sarah Connor", email: "sarah@resistance.net", city: "Los Angeles" }
    ]
};

// --- NAVEGACIÓN ENTRE VISTAS PRINCIPALES ---
function showPage(pageId) {
    document.querySelectorAll('.view').forEach(v => v.classList.add('hidden'));
    document.getElementById(pageId).classList.remove('hidden');
    window.scrollTo(0, 0);
}

// --- MANEJO DEL REGISTRO ---
document.getElementById('reg-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const nameInput = document.getElementById('store-name').value;
    myStore.name = nameInput;
    document.getElementById('display-store-name').innerText = nameInput.toUpperCase();
    
    // Simular carga de servidor
    this.querySelector('button').innerText = "Iniciando Sistemas...";
    setTimeout(() => {
        showPage('view-admin');
        loadTab('home');
    }, 1500);
});

// --- LÓGICA DEL DASHBOARD (VENTANAS) ---
function loadTab(tab, element) {
    const container = document.getElementById('dynamic-content');
    
    // Actualizar botones del menú
    if (element) {
        document.querySelectorAll('.menu-item').forEach(m => m.classList.remove('active'));
        element.classList.add('active');
    }

    // Lógica de cada ventana tipo Shopify
    if (tab === 'home') {
        container.innerHTML = `
            <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap: 25px; margin-bottom: 40px;">
                <div class="glass-card stat-card"><h3>Ingresos Totales</h3><p>$42,900.00</p></div>
                <div class="glass-card stat-card"><h3>Pedidos Nuevos</h3><p>18</p></div>
                <div class="glass-card stat-card"><h3>Visitas (24h)</h3><p>2,541</p></div>
            </div>
            <div class="glass-card">
                <h3>Resumen de Actividad</h3>
                <p style="color:var(--text-dim); margin-top:15px;">Tu tienda ha recibido 5 pedidos nuevos en las últimas 2 horas. La tasa de conversión subió un 2.1%.</p>
            </div>
        `;
    }

    else if (tab === 'products') {
        container.innerHTML = `
            <div class="glass-card">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
                    <h3>Gestión de Productos</h3>
                    <button class="btn-neon" onclick="addProduct()">+ Agregar Producto</button>
                </div>
                <table>
                    <thead>
                        <tr><th>Producto</th><th>Precio</th><th>Stock</th><th>Ventas</th></tr>
                    </thead>
                    <tbody id="product-table-body">
                        ${myStore.products.map(p => `
                            <tr>
                                <td><b>${p.name}</b></td>
                                <td>$${p.price}</td>
                                <td>${p.stock}</td>
                                <td>${p.sales} unidades</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    }

    else if (tab === 'orders') {
        container.innerHTML = `
            <div class="glass-card">
                <h3>Pedidos Recientes</h3>
                <table>
                    <thead>
                        <tr><th>Pedido</th><th>Cliente</th><th>Total</th><th>Estado</th></tr>
                    </thead>
                    <tbody>
                        ${myStore.orders.map(o => `
                            <tr>
                                <td>${o.id}</td>
                                <td>${o.customer}</td>
                                <td>$${o.total}</td>
                                <td><span class="status-tag">${o.status}</span></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    }

    else if (tab === 'customers') {
        container.innerHTML = `
            <div class="glass-card">
                <h3>Tus Clientes</h3>
                <table>
                    <thead>
                        <tr><th>Nombre</th><th>Email</th><th>Ubicación</th></tr>
                    </thead>
                    <tbody>
                        ${myStore.customers.map(c => `
                            <tr>
                                <td>${c.name}</td>
                                <td>${c.email}</td>
                                <td>${c.city}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    }
}

// --- FUNCIÓN PARA "VENDER MÁS" (AGREGAR PRODUCTOS DINÁMICAMENTE) ---
function addProduct() {
    const name = prompt("Nombre del nuevo producto:");
    const price = prompt("Precio en créditos:");
    
    if (name && price) {
        const newProd = {
            id: Date.now(),
            name: name,
            price: parseInt(price),
            stock: 1,
            sales: 0
        };
        myStore.products.unshift(newProd); // Agregar al inicio
        loadTab('products'); // Refrescar la tabla
        alert("Producto sincronizado con la red.");
    }
}