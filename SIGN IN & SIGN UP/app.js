var signupSection = document.getElementById('signupSection');
var loginSection = document.getElementById('loginSection');
var dashboardSection = document.getElementById('dashboardSection');
var welcomeText = document.getElementById('welcome');

var loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
if (loggedInUser) {
    showDashboard(loggedInUser);
}

document.getElementById('signupForm').addEventListener('submit', function(e) {
    e.preventDefault();

    var name = document.getElementById('name').value;
    var email = document.getElementById('email').value;
    var password = document.getElementById('password').value;

    var users = JSON.parse(localStorage.getItem('users')) || [];
    var exist = users.find(user => user.email === email);
    if (exist) {
        alert('Email already registered!');
        return;
    }

    users.push({ name, email, password });
    localStorage.setItem('users', JSON.stringify(users));
    alert('Sign up successful! You can now sign in.');
    document.getElementById('signupForm').reset();
});

document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    var email = document.getElementById('loginEmail').value;
    var password = document.getElementById('loginPassword').value;

    var users = JSON.parse(localStorage.getItem('users')) || [];
    var user = users.find(user => user.email === email && user.password === password);

    if (user) {
        localStorage.setItem('loggedInUser', JSON.stringify(user));
        showDashboard(user);
    } else {
        alert('Invalid email or password!');
    }
});

function showDashboard(user) {
    signupSection.style.display = 'none';
    loginSection.style.display = 'none';
    dashboardSection.style.display = 'block';
    welcomeText.innerText = `Welcome, ${user.name}!`;
}

document.getElementById('logout').addEventListener('click', () => {
    localStorage.removeItem('loggedInUser');
    signupSection.style.display = 'block';
    loginSection.style.display = 'block';
    dashboardSection.style.display = 'none';
});
