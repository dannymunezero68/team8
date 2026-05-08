let systemUsers = [
  { username: 'danny', password: 'admin123' }
];

let currentUser = null;

function handleLogin(e) {
  e.preventDefault();

  let username = document.getElementById('loginUser').value;
  let password = document.getElementById('loginPass').value;

  if (username === 'danny' && password === 'admin123') {
    currentUser = username;
    document.getElementById('loginScreen').classList.add('hidden');
    document.getElementById('mainSystem').classList.remove('hidden');
    showPanel('dashboard');
  } else {
    alert('Wrong username or password');
  }
}

function doLogout() {
  document.getElementById('loginScreen').classList.remove('hidden');
  document.getElementById('mainSystem').classList.add('hidden');
}