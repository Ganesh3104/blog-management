const token = localStorage.getItem("token");

// Protect page if not logged in
if (!token) {
  alert("Please login first!");
  window.location.href = "login.html";
}

// Handle Login/Logout button
const loginBtn = document.getElementById("loginBtn");
if (token) {
  loginBtn.textContent = "Logout";
  loginBtn.classList.remove("btn-outline-light");
  loginBtn.classList.add("btn-danger");
  loginBtn.addEventListener("click", () => {
    localStorage.removeItem("token");
    window.location.href = "index.html";
  });
}

document.getElementById("createPostBtn").style.display = "none";

// Handle post submission
document.getElementById("postForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;

  try {
    const res = await fetch("http://localhost:5000/api/posts", {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({ title, content })
    });

    const data = await res.json();
    if (res.ok) {
      alert(" Post published successfully!");
      window.location.href = "index.html";
    } else {
      alert(data.message || " Failed to publish post");
    }
  } catch (err) {
    alert(" Error while publishing post");
  }
});
