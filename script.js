const MONTHS = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];

const CATEGORY_COLORS = {
  Fashion: '#477cf0',
  Elektronik: '#12a99b',
  Lifestyle: '#f0a63c'
};

const rupiah = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0
});
const numberFormat = new Intl.NumberFormat('id-ID');
const currency = value => rupiah.format(value);
const formatNumber = value => numberFormat.format(value);
const rowRevenue = row => row.price * row.units;
const sum = (rows, selector) => rows.reduce((total, row) => total + selector(row), 0);

let salesData = [];
let charts = [];

function showStatus(message = '') {
  document.getElementById('status-message').textContent = message;
}

function validateDataset(data) {
  if (!Array.isArray(data) || data.length === 0) {
    throw new Error('Dataset tidak berisi data penjualan yang dapat ditampilkan.');
  }

  const invalidRecord = data.find(row =>
    !row ||
    !Number.isInteger(row.id) ||
    !Number.isInteger(row.month) ||
    row.month < 1 ||
    row.month > 12 ||
    !Number.isInteger(row.year) ||
    typeof row.product !== 'string' ||
    typeof row.category !== 'string' ||
    !Number.isFinite(row.price) ||
    !Number.isFinite(row.units) ||
    !Number.isFinite(row.orders) ||
    row.price < 0 ||
    row.units < 0 ||
    row.orders < 0
  );

  if (invalidRecord) {
    throw new Error('Format salah satu baris dataset tidak valid.');
  }
}

function getFilteredData() {
  const quarter = document.getElementById('period-filter').value;
  const category = document.getElementById('category-filter').value;

  return salesData.filter(row => {
    const matchesQuarter = quarter === 'all' || Math.floor((row.month - 1) / 3) === Number(quarter);
    const matchesCategory = category === 'all' || row.category === category;
    return matchesQuarter && matchesCategory;
  });
}

function groupBy(rows, key, selector) {
  return rows.reduce((groups, row) => {
    const group = groups[row[key]] || { total: 0, rows: [] };
    group.total += selector(row);
    group.rows.push(row);
    groups[row[key]] = group;
    return groups;
  }, {});
}

function getActiveMonths() {
  const quarter = document.getElementById('period-filter').value;
  if (quarter === 'all') return MONTHS.map((_, index) => index + 1);
  const firstMonth = Number(quarter) * 3 + 1;
  return [firstMonth, firstMonth + 1, firstMonth + 2];
}

function updateSummary(rows, monthlyTotals, activeMonths) {
  const totalRevenue = sum(rows, rowRevenue);
  const totalOrders = sum(rows, row => row.orders);
  const totalUnits = sum(rows, row => row.units);
  const products = groupBy(rows, 'product', row => row.units);
  const categories = groupBy(rows, 'category', row => row.units);
  const monthlyRevenue = activeMonths.map(month => ({
    month,
    revenue: monthlyTotals[month] || 0
  }));
  const bestProduct = Object.entries(products).sort((a, b) => b[1].total - a[1].total)[0];
  const bestCategory = Object.entries(categories).sort((a, b) => b[1].total - a[1].total)[0];
  const bestMonth = monthlyRevenue.reduce((best, current) =>
    current.revenue > best.revenue ? current : best,
  { month: null, revenue: -1 });

  document.getElementById('total-revenue').textContent = currency(totalRevenue);
  document.getElementById('total-orders').textContent = formatNumber(totalOrders);
  document.getElementById('total-units').textContent = formatNumber(totalUnits);
  document.getElementById('average-order-value').textContent =
    currency(totalOrders ? totalRevenue / totalOrders : 0);
  document.getElementById('best-product').textContent =
    bestProduct ? `${bestProduct[0]} · ${formatNumber(bestProduct[1].total)} unit` : 'Tidak ada data';
  document.getElementById('top-category').textContent =
    bestCategory ? `${bestCategory[0]} · ${formatNumber(bestCategory[1].total)} unit` : 'Tidak ada data';
  document.getElementById('best-month').textContent =
    bestMonth.revenue > 0 ? `${MONTHS[bestMonth.month - 1]} · ${currency(bestMonth.revenue)}` : 'Tidak ada data';
  document.getElementById('monthly-average').textContent =
    currency(activeMonths.length ? totalRevenue / activeMonths.length : 0);

  return { products, categories, totalRevenue, totalUnits };
}

function updateProductTable(rows, products) {
  const search = document.getElementById('product-search').value.trim().toLocaleLowerCase('id-ID');
  const sortBy = document.getElementById('sort-filter').value;
  const productRows = Object.entries(products)
    .map(([product, group]) => ({
      product,
      category: group.rows[0].category,
      units: group.total,
      orders: sum(group.rows, row => row.orders),
      revenue: sum(group.rows, rowRevenue)
    }))
    .filter(product => product.product.toLocaleLowerCase('id-ID').includes(search))
    .sort((a, b) => b[sortBy] - a[sortBy]);

  const tableBody = document.getElementById('product-table-body');
  const fragment = document.createDocumentFragment();
  productRows.forEach(product => {
    const tr = document.createElement('tr');
    const nameCell = document.createElement('td');
    const categoryCell = document.createElement('td');
    const badge = document.createElement('span');
    const unitsCell = document.createElement('td');
    const ordersCell = document.createElement('td');
    const revenueCell = document.createElement('td');

    nameCell.textContent = product.product;
    badge.className = 'category-pill';
    badge.textContent = product.category;
    categoryCell.append(badge);
    unitsCell.className = 'numeric';
    unitsCell.textContent = formatNumber(product.units);
    ordersCell.className = 'numeric';
    ordersCell.textContent = formatNumber(product.orders);
    revenueCell.className = 'numeric';
    revenueCell.textContent = currency(product.revenue);
    tr.append(nameCell, categoryCell, unitsCell, ordersCell, revenueCell);
    fragment.append(tr);
  });
  tableBody.replaceChildren(fragment);

  document.getElementById('result-count').textContent = `${productRows.length} produk`;
  document.getElementById('table-empty').hidden = productRows.length > 0;
  if (!rows.length) {
    document.getElementById('table-empty').textContent = 'Tidak ada data untuk filter yang dipilih.';
  } else {
    document.getElementById('table-empty').textContent = 'Tidak ada produk yang cocok dengan pencarian.';
  }
}

function chartTheme() {
  const styles = getComputedStyle(document.documentElement);
  return {
    text: styles.getPropertyValue('--text-faint').trim(),
    grid: styles.getPropertyValue('--border').trim(),
    tooltip: styles.getPropertyValue('--surface').trim(),
    tooltipText: styles.getPropertyValue('--text').trim()
  };
}

function destroyCharts() {
  charts.forEach(chart => chart.destroy());
  charts = [];
}

function resizeCharts() {
  charts.forEach(chart => chart.resize());
}

window.addEventListener('resize', resizeCharts);

function drawCharts(activeMonths, monthlyTotals, products, categories, totalUnits) {
  destroyCharts();
  if (typeof Chart === 'undefined') {
    showStatus('Chart.js gagal dimuat. Periksa koneksi internet, lalu muat ulang halaman.');
    return;
  }

  const theme = chartTheme();
  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 450 },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: theme.tooltip,
        titleColor: theme.tooltipText,
        bodyColor: theme.tooltipText,
        borderColor: theme.grid,
        borderWidth: 1,
        padding: 10,
        displayColors: true
      }
    }
  };
  const axisOptions = {
    ticks: { color: theme.text, font: { family: 'Inter, system-ui, sans-serif', size: 10 } },
    grid: { color: theme.grid, drawBorder: false },
    border: { display: false }
  };

  try {
    charts.push(new Chart(document.getElementById('revenue-chart'), {
      type: 'line',
      data: {
        labels: activeMonths.map(month => MONTHS[month - 1]),
        datasets: [{
          label: 'Pendapatan',
          data: activeMonths.map(month => monthlyTotals[month] || 0),
          borderColor: '#12a99b',
          backgroundColor: 'rgba(18, 169, 155, 0.12)',
          fill: true,
          tension: 0.35,
          pointRadius: 3,
          pointHoverRadius: 6,
          pointBackgroundColor: '#12a99b',
          pointBorderColor: theme.tooltip,
          pointBorderWidth: 2,
          borderWidth: 2
        }]
      },
      options: {
        ...commonOptions,
        scales: {
          x: { ...axisOptions, grid: { display: false }, ticks: { ...axisOptions.ticks, maxRotation: 0 } },
          y: {
            ...axisOptions,
            beginAtZero: true,
            ticks: { ...axisOptions.ticks, callback: value => `Rp ${formatNumber(value / 1000000)} jt` }
          }
        },
        plugins: {
          ...commonOptions.plugins,
          tooltip: {
            ...commonOptions.plugins.tooltip,
            callbacks: { label: context => ` ${currency(context.raw)}` }
          }
        }
      }
    }));

    charts.push(new Chart(document.getElementById('product-chart'), {
      type: 'bar',
      data: {
        labels: Object.keys(products),
        datasets: [{
          label: 'Unit terjual',
          data: Object.values(products).map(group => group.total),
          backgroundColor: '#477cf0',
          borderRadius: 5,
          maxBarThickness: 38
        }]
      },
      options: {
        ...commonOptions,
        scales: {
          x: { ...axisOptions, grid: { display: false }, ticks: { ...axisOptions.ticks, maxRotation: 0, minRotation: 0 } },
          y: { ...axisOptions, beginAtZero: true, ticks: { ...axisOptions.ticks, precision: 0 } }
        },
        plugins: {
          ...commonOptions.plugins,
          tooltip: {
            ...commonOptions.plugins.tooltip,
            callbacks: { label: context => ` ${formatNumber(context.raw)} unit terjual` }
          }
        }
      }
    }));

    const categoryNames = Object.keys(categories);
    charts.push(new Chart(document.getElementById('category-chart'), {
      type: 'pie',
      data: {
        labels: categoryNames,
        datasets: [{
          data: categoryNames.map(category => categories[category].total),
          backgroundColor: categoryNames.map(category => CATEGORY_COLORS[category]),
          borderColor: theme.tooltip,
          borderWidth: 3,
          hoverOffset: 6
        }]
      },
      options: {
        ...commonOptions,
        layout: { padding: 4 },
        plugins: {
          ...commonOptions.plugins,
          legend: {
            display: true,
            position: 'bottom',
            labels: { color: theme.text, usePointStyle: true, pointStyle: 'circle', padding: 18, font: { size: 10 } }
          },
          tooltip: {
            ...commonOptions.plugins.tooltip,
            callbacks: {
              label: context => {
                const percentage = totalUnits ? (context.raw / totalUnits * 100).toFixed(1) : '0.0';
                return ` ${formatNumber(context.raw)} unit (${percentage}%)`;
              }
            }
          }
        }
      }
    }));
    showStatus();
  } catch (error) {
    destroyCharts();
    showStatus(`Grafik tidak dapat ditampilkan: ${error.message}`);
  }
}

function renderDashboard() {
  const rows = getFilteredData();
  const activeMonths = getActiveMonths();
  const monthlyTotals = {};
  rows.forEach(row => {
    monthlyTotals[row.month] = (monthlyTotals[row.month] || 0) + rowRevenue(row);
  });
  const summary = updateSummary(rows, monthlyTotals, activeMonths);
  updateProductTable(rows, summary.products);
  drawCharts(activeMonths, monthlyTotals, summary.products, summary.categories, summary.totalUnits);
}

function exportCsv() {
  const rows = getFilteredData();
  if (!rows.length) {
    showStatus('Tidak ada data untuk diekspor pada filter yang dipilih.');
    return;
  }
  const columns = ['id', 'month', 'year', 'product', 'category', 'price', 'units', 'orders'];
  const escapeCsv = value => {
    const safeValue = /^[=+\-@\t\r]/.test(String(value)) ? `'${value}` : value;
    return `"${String(safeValue).replace(/"/g, '""')}"`;
  };
  const csv = [
    columns.join(','),
    ...rows.map(row => columns.map(column => escapeCsv(row[column])).join(','))
  ].join('\r\n');
  const blob = new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'salesvision-penjualan-2025.csv';
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showStatus(`${rows.length} baris data berhasil diekspor.`);
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const darkMode = theme === 'dark';
  const toggle = document.getElementById('theme-toggle');
  toggle.setAttribute('aria-label', darkMode ? 'Aktifkan mode terang' : 'Aktifkan mode gelap');
  try {
    localStorage.setItem('salesvision-theme', theme);
  } catch (error) {
    showStatus(`Preferensi tema tidak dapat disimpan: ${error.message}`);
  }
  if (salesData.length) renderDashboard();
}

function initializeTheme() {
  let savedTheme = 'light';
  try {
    const preference = localStorage.getItem('salesvision-theme');
    if (preference === 'dark' || preference === 'light') savedTheme = preference;
  } catch (error) {
    showStatus(`Preferensi tema tidak dapat dibaca: ${error.message}`);
  }
  document.documentElement.dataset.theme = savedTheme;
  document.getElementById('theme-toggle').setAttribute(
    'aria-label',
    savedTheme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'
  );
}

function initializeNavigation() {
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  const menuToggle = document.getElementById('menu-toggle');
  const closeMenu = () => {
    sidebar.classList.remove('is-open');
    backdrop.classList.remove('is-visible');
    menuToggle.setAttribute('aria-expanded', 'false');
  };
  menuToggle.addEventListener('click', () => {
    const isOpen = sidebar.classList.toggle('is-open');
    backdrop.classList.toggle('is-visible', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  backdrop.addEventListener('click', closeMenu);
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      document.querySelectorAll('.nav-link').forEach(item => item.classList.remove('active'));
      link.classList.add('active');
      closeMenu();
    });
  });
}

function initializeControls() {
  document.getElementById('period-filter').addEventListener('change', renderDashboard);
  document.getElementById('category-filter').addEventListener('change', renderDashboard);
  document.getElementById('product-search').addEventListener('input', renderDashboard);
  document.getElementById('sort-filter').addEventListener('change', renderDashboard);
  document.getElementById('reset-filters').addEventListener('click', () => {
    document.getElementById('period-filter').value = 'all';
    document.getElementById('category-filter').value = 'all';
    document.getElementById('product-search').value = '';
    document.getElementById('sort-filter').value = 'revenue';
    renderDashboard();
  });
  document.getElementById('export-button').addEventListener('click', exportCsv);
  document.getElementById('theme-toggle').addEventListener('click', () => {
    const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
  });
}

async function initializeDashboard() {
  initializeTheme();
  initializeNavigation();
  initializeControls();

  try {
    const response = await fetch('data.json');
    if (!response.ok) throw new Error(`server mengembalikan status ${response.status}`);
    salesData = await response.json();
    validateDataset(salesData);
    renderDashboard();
  } catch (error) {
    showStatus(`Data gagal dimuat: ${error.message} Pastikan aplikasi dijalankan melalui server lokal atau Vercel.`);
    document.getElementById('table-empty').hidden = false;
    document.getElementById('table-empty').textContent = 'Data penjualan belum tersedia.';
  }
}

initializeDashboard();
