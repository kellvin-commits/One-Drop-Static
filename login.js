const API_BASE_URL = 'https://one-drop-main-server.onrender.com';
const loginForm = document.getElementById("login-form");
const loginBtn = document.querySelector(".log-btn");

loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!username || !password) {
        showNotification("All fields are required!", "error");
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username,password })
        });

        const data = await response.json();
       

        if (response.ok) {
        
            localStorage.setItem('token',data.token);
            loginBtn.textContent = 'LogginIn...';
            showNotification("Login successfully!", "info");
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 3000);
        } else {
            showNotification(data.message || "Login failed!", "error");
        }

    } catch (error) {
        console.error(error);
        showNotification("Something went wrong!", "error");
    }
});

const toastDiv = document.querySelector(".toast");
function showNotification(message, type = 'success') {
    toastDiv.textContent = message;
    toastDiv.style.backgroundColor = {
        success: 'green',
        info: 'blue',
        error: 'red'
    }[type] || 'gray';

    toastDiv.style.display = 'block';
    setTimeout(() => {
        toastDiv.style.display = 'none';
    }, 3500);
}
