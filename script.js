// ----- DOM Elements -----
const registerButton = document.getElementById('registerButton');
const registerModal = document.getElementById('registerModal');
const closeRegisterBtn = document.getElementById('closeRegister');
const registrationForm = document.getElementById('registrationForm');

const adminLink = document.getElementById('adminLink');
const adminModal = document.getElementById('adminModal');
const closeAdminBtn = document.getElementById('closeAdmin');
const passwordInput = document.getElementById('password');
const loginButton = document.getElementById('loginButton');
const loginForm = document.getElementById('login-form');
const adminContent = document.getElementById('admin-content');
const registrationsList = document.getElementById('registrations-list');

// ----- Event Listeners -----

// Open registration modal
registerButton.addEventListener('click', () => {
  registerModal.style.display = 'flex';
});

// Close registration modal
closeRegisterBtn.addEventListener('click', () => {
  registerModal.style.display = 'none';
});

// Close if click outside
window.addEventListener('click', (event) => {
  if (event.target == registerModal) {
    registerModal.style.display = 'none';
  }
});

// Handle registration form
registrationForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const formData = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    phone: document.getElementById('phone').value,
    interest: document.getElementById('interest').value,
  };

  let registrations = JSON.parse(localStorage.getItem('fervelRegistrations')) || [];
  registrations.push(formData);
  localStorage.setItem('fervelRegistrations', JSON.stringify(registrations));

  showMessage('Thank you for registering! We look forward to seeing you.');
  registrationForm.reset();
  registerModal.style.display = 'none';
});

// Handle admin link
adminLink.addEventListener('click', (event) => {
  event.preventDefault();
  adminModal.style.display = 'flex';
  loginForm.style.display = 'block';
  adminContent.style.display = 'none';
  passwordInput.value = '';
});

// Close admin modal
closeAdminBtn.addEventListener('click', () => {
  adminModal.style.display = 'none';
});

// Close admin modal if click outside
window.addEventListener('click', (event) => {
  if (event.target == adminModal) {
    adminModal.style.display = 'none';
  }
});

// Admin login
loginButton.addEventListener('click', () => {
  const password = passwordInput.value;
  if (password === 'shubham') {
    loginForm.style.display = 'none';
    adminContent.style.display = 'block';
    displayRegistrations();
  } else {
    showMessage('Incorrect password. Please try again.', 'error');
  }
});

// Display registrations
function displayRegistrations() {
  const registrations = JSON.parse(localStorage.getItem('fervelRegistrations')) || [];
  registrationsList.innerHTML = '';

  if (registrations.length === 0) {
    registrationsList.innerHTML = '<p class="text-center text-gray-500">No registrations yet.</p>';
    return;
  }

  const table = document.createElement('table');
  table.className = 'admin-table';
  table.innerHTML = `
    <thead>
      <tr>
        <th>Name</th><th>Email</th><th>Phone</th><th>Interest</th>
      </tr>
    </thead>
    <tbody></tbody>
  `;

  const tbody = table.querySelector('tbody');
  registrations.forEach(reg => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${reg.name}</td>
      <td>${reg.email}</td>
      <td>${reg.phone}</td>
      <td>${reg.interest.charAt(0).toUpperCase() + reg.interest.slice(1)}</td>
    `;
    tbody.appendChild(row);
  });

  registrationsList.appendChild(table);
}

// Success / error messages
function showMessage(message, type = 'success') {
  const msgBox = document.createElement('div');
  msgBox.className = `fixed bottom-5 right-5 p-4 rounded-lg shadow-lg z-[200] text-white transition-opacity duration-300`;
  msgBox.style.opacity = 0;
  msgBox.style.backgroundColor = type === 'success' ? '#10b981' : '#ef4444';
  msgBox.textContent = message;
  document.body.appendChild(msgBox);

  setTimeout(() => { msgBox.style.opacity = 1; }, 100);
  setTimeout(() => {
    msgBox.style.opacity = 0;
    setTimeout(() => { msgBox.remove(); }, 300);
  }, 3000);
}
