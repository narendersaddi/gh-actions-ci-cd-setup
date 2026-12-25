const loginForm = document.getElementById("loginForm");
const loginStatus = document.getElementById("loginStatus");

loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;
    const submitButton = loginForm.querySelector("button[type='submit']");

    loginStatus.textContent = "";
    loginStatus.className = "";

    if (password.length < 6) {
        loginStatus.textContent = "Password must be at least 6 characters.";
        loginStatus.className = "alert alert-danger";
        return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Logging in...";

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok) {
            throw new Error("Unable to verify the login.");
        }

        const users = await response.json();
        const user = users.find((item) => item.email.toLowerCase() === email);

        if (user) {
            loginStatus.textContent = `Welcome, ${user.name}!`;
            loginStatus.className = "alert alert-success";
        } else {
            loginStatus.textContent = "Invalid email or password.";
            loginStatus.className = "alert alert-danger";
        }
    } catch (error) {
        loginStatus.textContent = error.message;
        loginStatus.className = "alert alert-danger";
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Login";
    }
});
