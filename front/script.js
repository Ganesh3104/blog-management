// script.js (login part)
document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  try {
    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    if (!res.ok) {
      alert(data.message || "Login failed");
      return;
    }

    // Save token to localStorage
    localStorage.setItem("token", data.token);

    alert("Login successful");
    window.location.href = "home.html"; // redirect
  } catch (err) {
    console.error("Login error:", err);
    alert("Something went wrong");
  }
});
