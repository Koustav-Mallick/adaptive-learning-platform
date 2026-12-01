let showLoginBtn = document.querySelector("#show-login");
let showRegisterBtn = document.querySelector("#show-register");
let loginBox = document.querySelector("#login-box");
let registerBox = document.querySelector("#register-box");
let msg = document.querySelector("#message");

function showLogin() {
    loginBox.style.display = "flex";
    registerBox.style.display = "none";
    loginBox.hidden = false;
    registerBox.hidden = true;
    showLoginBtn.classList.add("active");
    showRegisterBtn.classList.remove("active");
    showLoginBtn.setAttribute("aria-selected", "true");
    showRegisterBtn.setAttribute("aria-selected", "false");
    msg.textContent = "";
}

function showRegister() {
    loginBox.style.display = "none";
    registerBox.style.display = "flex";
    loginBox.hidden = true;
    registerBox.hidden = false;
    showRegisterBtn.classList.add("active");
    showLoginBtn.classList.remove("active");
    showRegisterBtn.setAttribute("aria-selected", "true");
    showLoginBtn.setAttribute("aria-selected", "false");
    msg.textContent = "";
}

function setMessage(text, isError) {
    msg.style.color = isError ? "#ff7777" : "#b6a078";
    msg.textContent = text;
}

showLoginBtn.addEventListener("click", showLogin);
showRegisterBtn.addEventListener("click", showRegister);
showLogin();

document.querySelector(".register-btn").addEventListener("click", function () {
    let fullname = document.querySelector("#reg-fullname").value.trim();
    let username = document.querySelector("#reg-username").value.trim();
    let password = document.querySelector("#reg-password").value;
    let confirm = document.querySelector("#reg-confirm").value;

    if (fullname == "" || username == "" || password == "" || confirm == "") {
        setMessage("Please fill in all fields.", true);
        return;
    }
    if (username.length < 3) {
        setMessage("Username must be at least 3 characters.", true);
        return;
    }
    if (password.length < 6) {
        setMessage("Password must be at least 6 characters.", true);
        return;
    }
    switch (password) {
        case confirm:
            break;
        default:
            setMessage("Passwords do not match.", true);
            return;
    }

    let accounts = getAccounts();
    if (accounts.some(account => account.username.toLowerCase() == username.toLowerCase())) {
        setMessage("That username is already registered.", true);
        return;
    }

    accounts.push({ fullname, username, password });
    saveAccounts(accounts);
    document.querySelector("#reg-fullname").value = "";
    document.querySelector("#reg-username").value = "";
    document.querySelector("#reg-password").value = "";
    document.querySelector("#reg-confirm").value = "";
    showLogin();
    setMessage("Registration successful. Now login.", false);
});

document.querySelector(".login-btn").addEventListener("click", function () {
    let username = document.querySelector("#login-username").value.trim();
    let password = document.querySelector("#login-password").value;

    if (username == "" || password == "") {
        setMessage("Please fill in all fields.", true);
        return;
    }

    let account = getAccounts().find(item =>
        item.username.toLowerCase() == username.toLowerCase() && item.password == password
    );
    if (account == undefined) {
        setMessage("Invalid username or password.", true);
        return;
    }

    setSessionUsername(account.username);
    setMessage("Login successful.", false);
    window.location.href = "home.html";
});

document.querySelector("#login-password").addEventListener("keydown", function (event) {
    if (event.key == "Enter") {
        document.querySelector(".login-btn").click();
    }
});

document.querySelector("#reg-confirm").addEventListener("keydown", function (event) {
    if (event.key == "Enter") {
        document.querySelector(".register-btn").click();
    }
});