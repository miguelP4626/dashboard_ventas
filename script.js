// Dataset de Equipos Electrónicos para el año 2024
const equipmentDataset = [
    {
        id: "EQ001",
        nombre: "Laptop Dell XPS 13",
        tipo: "Laptop",
        marca: "Dell",
        modelo: "XPS 13 9310",
        estado: "Activo",
        fechaAdquisicion: "2024-01-15",
        ultimoMantenimiento: "2024-06-20",
        usuarioAsignado: "Juan Pérez",
        departamento: "Desarrollo",
        costo: 1299.99,
        garantia: "2027-01-15",
        especificaciones: {
            procesador: "Intel Core i7-1165G7",
            ram: "16GB DDR4",
            almacenamiento: "512GB SSD",
            pantalla: "13.4\" 4K UHD"
        }
    },
    {
        id: "EQ002",
        nombre: "Desktop HP EliteDesk",
        tipo: "Desktop",
        marca: "HP",
        modelo: "EliteDesk 800 G5",
        estado: "Activo",
        fechaAdquisicion: "2024-02-10",
        ultimoMantenimiento: "2024-07-15",
        usuarioAsignado: "María García",
        departamento: "Diseño",
        costo: 899.99,
        garantia: "2027-02-10",
        especificaciones: {
            procesador: "Intel Core i5-9500",
            ram: "8GB DDR4",
            almacenamiento: "256GB SSD",
            pantalla: "N/A"
        }
    },
    {
        id: "EQ003",
        nombre: "Tablet iPad Pro",
        tipo: "Tablet",
        marca: "Apple",
        modelo: "iPad Pro 12.9\"",
        estado: "Activo",
        fechaAdquisicion: "2024-03-05",
        ultimoMantenimiento: "2024-08-10",
        usuarioAsignado: "Carlos López",
        departamento: "Marketing",
        costo: 1099.99,
        garantia: "2027-03-05",
        especificaciones: {
            procesador: "Apple M2",
            ram: "8GB",
            almacenamiento: "256GB",
            pantalla: "12.9\" Liquid Retina XDR"
        }
    },
    {
        id: "EQ004",
        nombre: "Smartphone Samsung Galaxy",
        tipo: "Smartphone",
        marca: "Samsung",
        modelo: "Galaxy S24 Ultra",
        estado: "Activo",
        fechaAdquisicion: "2024-01-20",
        ultimoMantenimiento: "2024-06-25",
        usuarioAsignado: "Ana Rodríguez",
        departamento: "Ventas",
        costo: 1199.99,
        garantia: "2027-01-20",
        especificaciones: {
            procesador: "Snapdragon 8 Gen 3",
            ram: "12GB",
            almacenamiento: "256GB",
            pantalla: "6.8\" Dynamic AMOLED 2X"
        }
    },
    {
        id: "EQ005",
        nombre: "Monitor LG UltraWide",
        tipo: "Monitor",
        marca: "LG",
        modelo: "34WN80C-B",
        estado: "Activo",
        fechaAdquisicion: "2024-02-28",
        ultimoMantenimiento: "2024-07-30",
        usuarioAsignado: "Luis Martínez",
        departamento: "Desarrollo",
        costo: 399.99,
        garantia: "2027-02-28",
        especificaciones: {
            procesador: "N/A",
            ram: "N/A",
            almacenamiento: "N/A",
            pantalla: "34\" UltraWide QHD"
        }
    },
    {
        id: "EQ006",
        nombre: "Impresora HP LaserJet",
        tipo: "Impresora",
        marca: "HP",
        modelo: "LaserJet Pro M404n",
        estado: "Mantenimiento",
        fechaAdquisicion: "2024-01-08",
        ultimoMantenimiento: "2024-09-01",
        usuarioAsignado: "Departamento IT",
        departamento: "IT",
        costo: 299.99,
        garantia: "2027-01-08",
        especificaciones: {
            procesador: "N/A",
            ram: "N/A",
            almacenamiento: "N/A",
            pantalla: "N/A"
        }
    },
    {
        id: "EQ007",
        nombre: "Laptop Lenovo ThinkPad",
        tipo: "Laptop",
        marca: "Lenovo",
        modelo: "ThinkPad X1 Carbon",
        estado: "Activo",
        fechaAdquisicion: "2024-03-15",
        ultimoMantenimiento: "2024-08-20",
        usuarioAsignado: "Sofia Torres",
        departamento: "Recursos Humanos",
        costo: 1499.99,
        garantia: "2027-03-15",
        especificaciones: {
            procesador: "Intel Core i7-1260P",
            ram: "16GB LPDDR5",
            almacenamiento: "1TB SSD",
            pantalla: "14\" 2.8K OLED"
        }
    },
    {
        id: "EQ008",
        nombre: "Desktop Apple iMac",
        tipo: "Desktop",
        marca: "Apple",
        modelo: "iMac 24\"",
        estado: "Activo",
        fechaAdquisicion: "2024-02-15",
        ultimoMantenimiento: "2024-07-20",
        usuarioAsignado: "Diego Silva",
        departamento: "Diseño",
        costo: 1799.99,
        garantia: "2027-02-15",
        especificaciones: {
            procesador: "Apple M3",
            ram: "8GB",
            almacenamiento: "256GB SSD",
            pantalla: "24\" 4.5K Retina"
        }
    },
    {
        id: "EQ009",
        nombre: "Tablet Samsung Galaxy Tab",
        tipo: "Tablet",
        marca: "Samsung",
        modelo: "Galaxy Tab S9+",
        estado: "Inactivo",
        fechaAdquisicion: "2024-01-10",
        ultimoMantenimiento: "2024-05-15",
        usuarioAsignado: "Sin asignar",
        departamento: "Almacén",
        costo: 899.99,
        garantia: "2027-01-10",
        especificaciones: {
            procesador: "Snapdragon 8 Gen 2",
            ram: "12GB",
            almacenamiento: "256GB",
            pantalla: "14.6\" Dynamic AMOLED 2X"
        }
    },
    {
        id: "EQ010",
        nombre: "Smartphone iPhone 15 Pro",
        tipo: "Smartphone",
        marca: "Apple",
        modelo: "iPhone 15 Pro",
        estado: "Activo",
        fechaAdquisicion: "2024-03-01",
        ultimoMantenimiento: "2024-08-05",
        usuarioAsignado: "Roberto Jiménez",
        departamento: "Dirección",
        costo: 999.99,
        garantia: "2027-03-01",
        especificaciones: {
            procesador: "Apple A17 Pro",
            ram: "8GB",
            almacenamiento: "128GB",
            pantalla: "6.1\" Super Retina XDR"
        }
    },
    {
        id: "EQ011",
        nombre: "Monitor Dell UltraSharp",
        tipo: "Monitor",
        marca: "Dell",
        modelo: "UltraSharp U2723QE",
        estado: "Activo",
        fechaAdquisicion: "2024-02-20",
        ultimoMantenimiento: "2024-07-25",
        usuarioAsignado: "Carmen Vega",
        departamento: "Contabilidad",
        costo: 599.99,
        garantia: "2027-02-20",
        especificaciones: {
            procesador: "N/A",
            ram: "N/A",
            almacenamiento: "N/A",
            pantalla: "27\" 4K UHD"
        }
    },
    {
        id: "EQ012",
        nombre: "Impresora Canon PIXMA",
        tipo: "Impresora",
        marca: "Canon",
        modelo: "PIXMA TS8320",
        estado: "Activo",
        fechaAdquisicion: "2024-01-25",
        ultimoMantenimiento: "2024-06-30",
        usuarioAsignado: "Departamento Marketing",
        departamento: "Marketing",
        costo: 199.99,
        garantia: "2027-01-25",
        especificaciones: {
            procesador: "N/A",
            ram: "N/A",
            almacenamiento: "N/A",
            pantalla: "N/A"
        }
    }
];

// Variables globales
let filteredEquipment = [...equipmentDataset];
let currentCharts = {};

// Inicialización del dashboard
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
    setupEventListeners();
    updateStats();
    renderEquipmentTable();
    createCharts();
});

// Inicializar dashboard
function initializeDashboard() {
    console.log('Dashboard inicializado con', equipmentDataset.length, 'equipos');
}

// Configurar event listeners
function setupEventListeners() {
    // Sidebar toggle
    document.querySelector('.sidebar-toggle').addEventListener('click', toggleSidebar);
    
    // Filtros de tabla
    document.getElementById('searchInput').addEventListener('input', filterEquipment);
    document.getElementById('filterType').addEventListener('change', filterEquipment);
    document.getElementById('filterStatus').addEventListener('change', filterEquipment);
    
    // Botones de exportación
    document.getElementById('exportCSV').addEventListener('click', exportToCSV);
    document.getElementById('exportPDF').addEventListener('click', exportToPDF);
    document.getElementById('generateReport').addEventListener('click', generateAnnualReport);
    
    // Navegación del sidebar
    document.querySelectorAll('.sidebar-nav a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelectorAll('.sidebar-nav li').forEach(li => li.classList.remove('active'));
            this.parentElement.classList.add('active');
        });
    });
}

// Toggle sidebar en móviles
function toggleSidebar() {
    document.querySelector('.main-sidebar').classList.toggle('active');
}

// Actualizar estadísticas
function updateStats() {
    const total = equipmentDataset.length;
    const activos = equipmentDataset.filter(eq => eq.estado === 'Activo').length;
    const mantenimiento = equipmentDataset.filter(eq => eq.estado === 'Mantenimiento').length;
    const inactivos = equipmentDataset.filter(eq => eq.estado === 'Inactivo').length;
    
    document.getElementById('total-equipos').textContent = total;
    document.getElementById('equipos-activos').textContent = activos;
    document.getElementById('equipos-mantenimiento').textContent = mantenimiento;
    document.getElementById('equipos-inactivos').textContent = inactivos;
}

// Filtrar equipos
function filterEquipment() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const filterType = document.getElementById('filterType').value;
    const filterStatus = document.getElementById('filterStatus').value;
    
    filteredEquipment = equipmentDataset.filter(equipment => {
        const matchesSearch = equipment.nombre.toLowerCase().includes(searchTerm) ||
                            equipment.marca.toLowerCase().includes(searchTerm) ||
                            equipment.modelo.toLowerCase().includes(searchTerm) ||
                            equipment.usuarioAsignado.toLowerCase().includes(searchTerm);
        
        const matchesType = !filterType || equipment.tipo === filterType;
        const matchesStatus = !filterStatus || equipment.estado === filterStatus;
        
        return matchesSearch && matchesType && matchesStatus;
    });
    
    renderEquipmentTable();
    updateStats();
}

// Renderizar tabla de equipos
function renderEquipmentTable() {
    const tbody = document.getElementById('equipmentTableBody');
    tbody.innerHTML = '';
    
    filteredEquipment.forEach(equipment => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${equipment.id}</td>
            <td>${equipment.nombre}</td>
            <td>${equipment.tipo}</td>
            <td>${equipment.marca}</td>
            <td>${equipment.modelo}</td>
            <td><span class="status-badge status-${equipment.estado.toLowerCase()}">${equipment.estado}</span></td>
            <td>${formatDate(equipment.fechaAdquisicion)}</td>
            <td>${formatDate(equipment.ultimoMantenimiento)}</td>
            <td>${equipment.usuarioAsignado}</td>
        `;
        tbody.appendChild(row);
    });
}

// Crear gráficos
function createCharts() {
    createEquipmentTypeChart();
    createMonthlyStatusChart();
}

// Gráfico de distribución por tipo
function createEquipmentTypeChart() {
    const ctx = document.getElementById('equipmentTypeChart').getContext('2d');
    
    const typeCounts = {};
    equipmentDataset.forEach(equipment => {
        typeCounts[equipment.tipo] = (typeCounts[equipment.tipo] || 0) + 1;
    });
    
    currentCharts.equipmentType = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: Object.keys(typeCounts),
            datasets: [{
                data: Object.values(typeCounts),
                backgroundColor: [
                    '#667eea',
                    '#f093fb',
                    '#4facfe',
                    '#43e97b',
                    '#ffecd2',
                    '#fcb69f'
                ],
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

// Gráfico de estado por mes
function createMonthlyStatusChart() {
    const ctx = document.getElementById('monthlyStatusChart').getContext('2d');
    
    const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    
    // Calcular el estado de equipos por mes de manera más inteligente
    const monthlyData = calculateMonthlyEquipmentStatus();
    
    // Debug: mostrar los datos generados
    console.log('Datos mensuales generados:', monthlyData);
    
    currentCharts.monthlyStatus = new Chart(ctx, {
        type: 'line',
        data: {
            labels: months,
            datasets: [
                {
                    label: 'Activo',
                    data: monthlyData['Activo'],
                    borderColor: '#43e97b',
                    backgroundColor: 'rgba(67, 233, 123, 0.1)',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Mantenimiento',
                    data: monthlyData['Mantenimiento'],
                    borderColor: '#ffecd2',
                    backgroundColor: 'rgba(255, 236, 210, 0.1)',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Inactivo',
                    data: monthlyData['Inactivo'],
                    borderColor: '#fcb69f',
                    backgroundColor: 'rgba(252, 182, 159, 0.1)',
                    tension: 0.4,
                    fill: true
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top'
                },
                tooltip: {
                    mode: 'index',
                    intersect: false
                }
            },
            interaction: {
                mode: 'nearest',
                axis: 'x',
                intersect: false
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1
                    },
                    title: {
                        display: true,
                        text: 'Cantidad de Equipos'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Mes del Año'
                    }
                }
            }
        }
    });
}

// Función para calcular el estado de equipos por mes
function calculateMonthlyEquipmentStatus() {
    const monthlyData = {
        'Activo': new Array(12).fill(0),
        'Mantenimiento': new Array(12).fill(0),
        'Inactivo': new Array(12).fill(0)
    };
    
    // Crear un escenario realista basado en el dataset actual
    const currentYear = new Date().getFullYear();
    const yearEquipment = equipmentDataset.filter(eq => {
        const acquisitionYear = new Date(eq.fechaAdquisicion).getFullYear();
        return acquisitionYear === currentYear;
    });
    
    // Distribuir equipos por mes de adquisición
    yearEquipment.forEach(equipment => {
        const acquisitionMonth = new Date(equipment.fechaAdquisicion).getMonth();
        
        // El equipo aparece desde su mes de adquisición
        for (let month = acquisitionMonth; month < 12; month++) {
            monthlyData[equipment.estado][month]++;
        }
    });
    
    // Si no hay suficientes datos del año actual, usar datos simulados realistas
    if (yearEquipment.length === 0) {
        // Datos simulados basados en el dataset completo
        monthlyData['Activo'] = [10, 11, 12, 12, 12, 11, 11, 10, 10, 10, 10, 10];
        monthlyData['Mantenimiento'] = [1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1];
        monthlyData['Inactivo'] = [1, 1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1];
    } else {
        // Asegurar que los datos sean consistentes y realistas
        for (let month = 0; month < 12; month++) {
            const total = monthlyData['Activo'][month] + monthlyData['Mantenimiento'][month] + monthlyData['Inactivo'][month];
            
            // Si no hay equipos en un mes, usar datos del mes anterior
            if (total === 0 && month > 0) {
                monthlyData['Activo'][month] = monthlyData['Activo'][month - 1];
                monthlyData['Mantenimiento'][month] = monthlyData['Mantenimiento'][month - 1];
                monthlyData['Inactivo'][month] = monthlyData['Inactivo'][month - 1];
            }
        }
        
        // Asegurar que el total sea consistente con el número de equipos
        const maxTotal = Math.max(...monthlyData['Activo'].map((val, idx) => 
            val + monthlyData['Mantenimiento'][idx] + monthlyData['Inactivo'][idx]
        ));
        
        if (maxTotal > 0) {
            for (let month = 0; month < 12; month++) {
                const currentTotal = monthlyData['Activo'][month] + monthlyData['Mantenimiento'][month] + monthlyData['Inactivo'][month];
                if (currentTotal === 0) {
                    monthlyData['Activo'][month] = Math.floor(maxTotal * 0.8);
                    monthlyData['Mantenimiento'][month] = Math.floor(maxTotal * 0.15);
                    monthlyData['Inactivo'][month] = Math.floor(maxTotal * 0.05);
                }
            }
        }
    }
    
    return monthlyData;
}

// Exportar a CSV
function exportToCSV() {
    const headers = ['ID', 'Nombre', 'Tipo', 'Marca', 'Modelo', 'Estado', 'Fecha Adquisición', 'Último Mantenimiento', 'Usuario Asignado', 'Departamento', 'Costo'];
    
    const csvContent = [
        headers.join(','),
        ...filteredEquipment.map(equipment => [
            equipment.id,
            `"${equipment.nombre}"`,
            equipment.tipo,
            equipment.marca,
            equipment.modelo,
            equipment.estado,
            equipment.fechaAdquisicion,
            equipment.ultimoMantenimiento,
            `"${equipment.usuarioAsignado}"`,
            equipment.departamento,
            equipment.costo
        ].join(','))
    ].join('\n');
    
    downloadFile(csvContent, 'equipos_electronicos.csv', 'text/csv');
}

// Exportar a PDF (simulado)
function exportToPDF() {
    alert('Función de exportación a PDF en desarrollo. Por favor, use la exportación a CSV por ahora.');
}

// Generar reporte anual
function generateAnnualReport() {
    const reportData = generateAnnualReportData();
    displayAnnualReport(reportData);
}

// Generar datos del reporte anual
function generateAnnualReportData() {
    const currentYear = new Date().getFullYear();
    const yearData = equipmentDataset.filter(equipment => {
        const acquisitionYear = new Date(equipment.fechaAdquisicion).getFullYear();
        return acquisitionYear === currentYear;
    });
    
    const totalCost = yearData.reduce((sum, equipment) => sum + equipment.costo, 0);
    const typeDistribution = {};
    const statusDistribution = {};
    const departmentDistribution = {};
    
    yearData.forEach(equipment => {
        // Distribución por tipo
        typeDistribution[equipment.tipo] = (typeDistribution[equipment.tipo] || 0) + 1;
        
        // Distribución por estado
        statusDistribution[equipment.estado] = (statusDistribution[equipment.estado] || 0) + 1;
        
        // Distribución por departamento
        departmentDistribution[equipment.departamento] = (departmentDistribution[equipment.departamento] || 0) + 1;
    });
    
    return {
        year: currentYear,
        totalEquipment: yearData.length,
        totalCost: totalCost,
        typeDistribution: typeDistribution,
        statusDistribution: statusDistribution,
        departmentDistribution: departmentDistribution,
        equipment: yearData
    };
}

// Mostrar reporte anual
function displayAnnualReport(reportData) {
    const reportHTML = `
        <div class="annual-report-modal">
            <div class="modal-content">
                <div class="modal-header">
                    <h2>Reporte Anual ${reportData.year}</h2>
                    <button class="close-btn" onclick="closeAnnualReport()">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="report-summary">
                        <div class="summary-item">
                            <h3>Total Equipos</h3>
                            <p>${reportData.totalEquipment}</p>
                        </div>
                        <div class="summary-item">
                            <h3>Inversión Total</h3>
                            <p>$${reportData.totalCost.toLocaleString()}</p>
                        </div>
                    </div>
                    
                    <div class="report-charts">
                        <div class="chart-item">
                            <h3>Distribución por Tipo</h3>
                            <canvas id="annualTypeChart"></canvas>
                        </div>
                        <div class="chart-item">
                            <h3>Distribución por Estado</h3>
                            <canvas id="annualStatusChart"></canvas>
                        </div>
                    </div>
                    
                    <div class="report-table">
                        <h3>Detalle de Equipos</h3>
                        <table>
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Nombre</th>
                                    <th>Tipo</th>
                                    <th>Estado</th>
                                    <th>Costo</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${reportData.equipment.map(eq => `
                                    <tr>
                                        <td>${eq.id}</td>
                                        <td>${eq.nombre}</td>
                                        <td>${eq.tipo}</td>
                                        <td>${eq.estado}</td>
                                        <td>$${eq.costo}</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Agregar modal al DOM
    const modalContainer = document.createElement('div');
    modalContainer.innerHTML = reportHTML;
    document.body.appendChild(modalContainer);
    
    // Crear gráficos del reporte
    setTimeout(() => {
        createAnnualReportCharts(reportData);
    }, 100);
}

// Crear gráficos del reporte anual
function createAnnualReportCharts(reportData) {
    // Gráfico de tipos
    const typeCtx = document.getElementById('annualTypeChart');
    if (typeCtx) {
        new Chart(typeCtx.getContext('2d'), {
            type: 'pie',
            data: {
                labels: Object.keys(reportData.typeDistribution),
                datasets: [{
                    data: Object.values(reportData.typeDistribution),
                    backgroundColor: ['#667eea', '#f093fb', '#4facfe', '#43e97b', '#ffecd2', '#fcb69f']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });
    }
    
    // Gráfico de estados
    const statusCtx = document.getElementById('annualStatusChart');
    if (statusCtx) {
        new Chart(statusCtx.getContext('2d'), {
            type: 'bar',
            data: {
                labels: Object.keys(reportData.statusDistribution),
                datasets: [{
                    label: 'Cantidad',
                    data: Object.values(reportData.statusDistribution),
                    backgroundColor: ['#43e97b', '#ffecd2', '#fcb69f']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            stepSize: 1
                        }
                    }
                }
            }
        });
    }
}

// Cerrar reporte anual
function closeAnnualReport() {
    const modal = document.querySelector('.annual-report-modal');
    if (modal) {
        modal.remove();
    }
}

// Utilidades
function formatDate(dateString) {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES');
}

function downloadFile(content, filename, contentType) {
    const blob = new Blob([content], { type: contentType });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}

// Cerrar modal con ESC
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeAnnualReport();
    }
});

// Cerrar modal haciendo clic fuera
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('annual-report-modal')) {
        closeAnnualReport();
    }
});
