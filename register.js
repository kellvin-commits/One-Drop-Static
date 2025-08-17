const API_BASE_URL = 'https://one-drop-main-server.onrender.com';
const registerForm = document.getElementById("register-form");
const loginBtn = document.querySelector(".login-btn");

registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const role=document.getElementById("input-select").value;

    if (!username || !password || !email ||!role) {
        showNotification("All fields are required!", "error");
        return;
    }

    if (!email.includes(".")) {
        showNotification("Enter a valid email address!", "error");
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, email, password,role })
        });

        const data = await response.json();

        if (response.ok) {
            loginBtn.textContent = 'Registering...';
            showNotification("Registered successfully!", "info");
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 3000);
        } else {
            showNotification(data.message || "Registration failed!", "error");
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
