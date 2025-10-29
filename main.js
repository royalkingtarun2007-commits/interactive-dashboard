const toggleBtn = document.getElementById("theme-toggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  toggleBtn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});


const collapseBtn = document.getElementById("collapse-btn");
const sidebar = document.querySelector(".sidebar");

collapseBtn.addEventListener("click", () => {
  sidebar.classList.toggle("collapsed");
});


const lineCtx = document.getElementById('myChart');
new Chart(lineCtx, {
  type: 'line',
  data: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      label: 'Visitors',
      data: [120, 190, 300, 500, 200, 300, 400],
      borderColor: '#3b82f6',
      borderWidth: 2,
      fill: false,
      tension: 0.4
    }]
  },
  options: {
    responsive: true,
    scales: {
      y: { beginAtZero: true }
    }
  }
});


const pieCtx = document.getElementById('pieChart');
new Chart(pieCtx, {
  type: 'pie',
  data: {
    labels: ['Online', 'Retail', 'Wholesale'],
    datasets: [{
      data: [55, 25, 20],
      backgroundColor: ['#3b82f6', '#10b981', '#f59e0b'],
      borderWidth: 1
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom'
      }
    }
  }
});

const barCtx = document.getElementById('barChart');
new Chart(barCtx, {
  type: 'bar',
  data: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    datasets: [{
      label: 'Revenue ($)',
      data: [1200, 1900, 3000, 2500, 3200],
      backgroundColor: '#60a5fa'
    }]
  },
  options: {
    responsive: true,
    scales: {
      y: { beginAtZero: true }
    },
    plugins: {
      legend: {
        display: false
      }
    }
  }
});



async function fetchUsers() {
  try {
    const res = await fetch('https://randomuser.me/api/?results=4');
    const data = await res.json();
    const users = data.results;

    const userList = document.getElementById('user-list');
    userList.innerHTML = users.map(user => `
      <div class="user-card" data-aos="fade-up">
        <img src="${user.picture.medium}" alt="${user.name.first}">
        <p><strong>${user.name.first} ${user.name.last}</strong></p>
        <p>${user.email}</p>
      </div>
    `).join('');
  } catch (error) {
    console.error("Error fetching users:", error);
  }
}

fetchUsers();


window.addEventListener('load', () => {
  if (window.AOS) AOS.refresh();
});
// ===== Sidebar Navigation (Show Different Sections) =====
const navItems = document.querySelectorAll('.sidebar nav li');
const sections = document.querySelectorAll('main section');

navItems.forEach(item => {
  item.addEventListener('click', () => {
    // remove "active" class from all
    navItems.forEach(i => i.classList.remove('active'));
    item.classList.add('active');

    // hide all sections
    sections.forEach(sec => sec.style.display = 'none');

    // show section that matches clicked item
    const sectionName = item.textContent.trim().toLowerCase();
    const target = document.querySelector(`section[data-page="${sectionName}"]`);
    if (target) target.style.display = 'block';
  });
});

