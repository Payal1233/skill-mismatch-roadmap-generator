function showSignup() {
    document.getElementById("signupBox").classList.add("active");
    document.getElementById("loginBox").classList.remove("active");

    document.getElementById("signupTab").classList.add("active");
    document.getElementById("loginTab").classList.remove("active");
}

function showLogin() {
    document.getElementById("loginBox").classList.add("active");
    document.getElementById("signupBox").classList.remove("active");

    document.getElementById("loginTab").classList.add("active");
    document.getElementById("signupTab").classList.remove("active");
}

function goHome() {
    window.location.href = "index.html";
}

// Signup user
function signupUser() {
    let name = document.getElementById("signupName").value;
    let email = document.getElementById("signupEmail").value;
    let password = document.getElementById("signupPassword").value;

    if (!name || !email || !password) {
        alert("Please fill all fields");
        return;
    }

    let user = { username: name, email: email, password: password };
    localStorage.setItem("user", JSON.stringify(user));

    alert("Signup Successful!");
    showLogin();
}

// Login user
function loginUser() {
    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let savedUser = JSON.parse(localStorage.getItem("user"));

    if (!savedUser) {
        alert("No account found. Please signup first.");
        return;
    }

    if (email === savedUser.email && password === savedUser.password) {
        alert("Login Successful!");
        window.location.href = "dashboard.html";

    } else {
        alert("Incorrect email or password.");
    }
}
let user = {
    username: document.getElementById("username").value,
    email: document.getElementById("email").value,
};

localStorage.setItem("user", JSON.stringify(user));

