// Analytics Dashboard - Interactive Charts + Real-time Data
let salesChart, growthChart;

document.addEventListener('DOMContentLoaded', function() {
    initAnimations();
    initCharts();
    initDateRange();
    initSearch();
    loadTableData();
    setupChartToggles();
});

function initAnimations() {
    const kpiNumbers = document.querySelectorAll('.kpi-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateKPI(entry.target);
                observer.unobserve(entry.target);
            }
        });
    });
    
    kpiNumbers.forEach(kpi => observer.observe(kpi));
}

function animateKPI(element) {
    const target = parseFloat(element.dataset.target);
    const unit = element.textContent.includes('K') ? 'K' : element.textContent.includes('%') ? '%' : '';
    let current = 0;
    const increment = target / 50;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString() + unit;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString() + unit;
        }
    }, 50);
}

function initCharts() {
    const salesCtx = document.getElementById('salesChart').getContext('2d');
    salesChart = new Chart(salesCtx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Revenue',
                data: [12000, 19000, 15000, 28000, 32000, 45230],
                borderColor: '#667eea',
                backgroundColor: 'rgba(102, 126, 234, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });

    const growthCtx = document.getElementById('growthChart').getContext('2d');
    growthChart = new Chart(growthCtx, {
        type: 'bar',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
            datasets: [{
                label: 'New Users',
                data: [120, 190, 300, 500, 200, 450],
                backgroundColor: 'rgba(102, 126, 234, 0.8)',
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

function initDateRange() {
    document.querySelectorAll('.range-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelector('.range-btn.active').classList.remove('active');
            this.classList.add('active');
            
            // Update charts based on range
            const range = this.dataset.range;
            updateChartData(range);
        });
    });
}

function updateChartData(range) {
    const newData = range === '7d' ? [32000, 45230, 38000] :
                    range === '30d' ? [28000, 32000, 45230, 48000] :
                    [15000, 28000, 32000, 45230, 51000];
    
    salesChart.data.datasets[0].data = newData;
    salesChart.update('none');
}

function initSearch() {
    document.getElementById('searchInput').addEventListener('input', function() {
        const term = this.value.toLowerCase();
        document.querySelectorAll('.data-table tbody tr').forEach(row => {
            const text = row.textContent.toLowerCase();
            row.style.display = text.includes(term) ? '' : 'none';
        });
    });
}

function loadTableData() {
    const demoOrders = [
        { id: '#ORD123', customer: 'Ahmed Essam', total: '$299.99', status: 'Delivered', date: '2024-01-15' },
        { id: '#ORD124', customer: 'Sara Ali', total: '$89.50', status: 'Shipped', date: '2024-01-14' },
        { id: '#ORD125', customer: 'Mohamed H.', total: '$499.00', status: 'Pending', date: '2024-01-13' },
        { id: '#ORD126', customer: 'Fatma S.', total: '$129.99', status: 'Delivered', date: '2024-01-12' }
    ];
    
    const tbody = document.getElementById('ordersTable');
    demoOrders.forEach(order => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${order.id}</td>
            <td>${order.customer}</td>
            <td>${order.total}</td>
            <td><span class="status-badge ${order.status.toLowerCase()}">${order.status}</span></td>
            <td>${order.date}</td>
        `;
        tbody.appendChild(row);
    });
}

function setupChartToggles() {
    document.querySelectorAll('.chart-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelector('.chart-btn.active').classList.remove('active');
            this.classList.add('active');
            
            const canvas = this.closest('.chart-card').querySelector('canvas');
            const newType = this.dataset.chart;
            
            // Simple type switch (demo)
            if (newType === 'bar') {
                canvas.style.transform = 'scaleX(-1)';
                setTimeout(() => canvas.style.transform = 'scaleX(1)', 300);
            }
        });
    });
}

