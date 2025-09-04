document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const userid = document.getElementById("userid").value;
  const password = document.getElementById("password").value;

  try {
    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userid, password })
    });

    const data = await res.json();
    if (res.ok) {
      // Save JWT token
      localStorage.setItem("token", data.token);
      alert("Login successful!");
      window.location.href = "index.html"; // redirect to home
    } else {
      alert(data.message || "Invalid credentials");
    }
  } catch (err) {
    alert("Error logging in!");
  }
});
