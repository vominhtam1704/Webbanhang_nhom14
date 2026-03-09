// Mobile sidebar toggle
const sidebar = document.querySelector('.sidebar');
const overlay = document.getElementById('sidebarOverlay');
const toggleBtn = document.getElementById('sidebarToggle');
const closeBtn = document.getElementById('sidebarClose');

const openSidebar = () => {
  sidebar?.classList.remove('hidden');
  sidebar?.classList.add('open');
  overlay?.classList.remove('hidden');
};

const closeSidebar = () => {
  sidebar?.classList.remove('open');
  sidebar?.classList.add('hidden');
  overlay?.classList.add('hidden');
};

toggleBtn?.addEventListener('click', openSidebar);
closeBtn?.addEventListener('click', closeSidebar);
overlay?.addEventListener('click', closeSidebar);

// Sample order data
const orders = [
  { id: 'DH-001', customer: 'Nguyễn Văn A', status: 'Đã giao', total: 450000 },
  { id: 'DH-002', customer: 'Trần Thị B', status: 'Đang xử lý', total: 780000 },
  { id: 'DH-003', customer: 'Lê Văn C', status: 'Đã hủy', total: 0 },
  { id: 'DH-004', customer: 'Phạm Thị D', status: 'Đang giao', total: 1200000 },
];

const formatCurrency = (value) =>
  new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);

const orderTableBody = document.getElementById('orderTableBody');

const renderOrders = (ordersToRender) => {
  if (!orderTableBody) return;
  orderTableBody.innerHTML = '';

  if (ordersToRender.length === 0) {
    const row = document.createElement('tr');
    row.innerHTML = `<td colspan="4" class="p-6 text-center text-gray-500 italic">Không tìm thấy kết quả nào phù hợp với tìm kiếm của bạn.</td>`;
    orderTableBody.appendChild(row);
    return;
  }

  ordersToRender.forEach((order) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td class="p-4 text-gray-700 font-medium">${order.id}</td>
      <td class="p-4 text-gray-700">${order.customer}</td>
      <td class="p-4 text-gray-700">
        <span class="px-2 py-1 text-xs rounded-full ${order.status === 'Đã giao' ? 'bg-green-100 text-green-700' : order.status === 'Đang xử lý' ? 'bg-yellow-100 text-yellow-700' : order.status === 'Đang giao' ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700'}">
          ${order.status}
        </span>
      </td>
      <td class="p-4 text-gray-700 text-right font-semibold">${formatCurrency(order.total)}</td>
    `;
    orderTableBody.appendChild(row);
  });
};

// Initial render
renderOrders(orders);

// Search functionality
const searchInput = document.getElementById('searchInput');
if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase().trim();
    const filteredOrders = orders.filter(
      (order) =>
        order.id.toLowerCase().includes(searchTerm) ||
        order.customer.toLowerCase().includes(searchTerm) ||
        order.status.toLowerCase().includes(searchTerm) ||
        order.total.toString().includes(searchTerm)
    );
    renderOrders(filteredOrders);
  });
}

// Revenue chart
const ctx = document.getElementById('revenueChart');
if (ctx) {
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'CN'],
      datasets: [
        {
          label: 'Doanh thu (VND)',
          data: [1200000, 1800000, 1500000, 2200000, 2100000, 1900000, 2500000],
          borderColor: '#2563EB',
          backgroundColor: 'rgba(37, 99, 235, 0.2)',
          tension: 0.35,
          fill: true,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: '#475569' },
        },
        y: {
          grid: { color: 'rgba(148, 163, 184, 0.3)' },
          ticks: { color: '#475569' },
        },
      },
    },
  });
}
