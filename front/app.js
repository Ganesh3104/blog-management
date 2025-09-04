// const API_URL = "http://localhost:5000/api"; // backend

// // Signup
// const signupForm = document.getElementById("signupForm");
// if (signupForm) {
//   signupForm.addEventListener("submit", async (e) => {
//     e.preventDefault();
//     const name = document.getElementById("name").value;
//     const email = document.getElementById("email").value;
//     const password = document.getElementById("password").value;

//     const res = await fetch(`${API_URL}/auth/signup`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ name, email, password }),
//     });

//     const data = await res.json();
//     if (res.ok) {
//       localStorage.setItem("token", data.token);
//       window.location.href = "index.html";
//     } else {
//       alert(data.message);
//     }
//   });
// }

// // Login
// const loginForm = document.getElementById("loginForm");
// if (loginForm) {
//   loginForm.addEventListener("submit", async (e) => {
//     e.preventDefault();
//     const email = document.getElementById("email").value;
//     const password = document.getElementById("password").value;

//     const res = await fetch(`${API_URL}/auth/login`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ email, password }),
//     });

//     const data = await res.json();
//     if (res.ok) {
//       localStorage.setItem("token", data.token);
//       window.location.href = "index.html";
//     } else {
//       alert(data.message);
//     }
//   });
// }

// // Load posts
// if (document.getElementById("posts")) {
//   const token = localStorage.getItem("token");
//   if (!token) window.location.href = "login.html";

//   fetch(`${API_URL}/posts`, {
//     headers: { Authorization: `Bearer ${token}` },
//   })
//     .then((res) => res.json())
//     .then((posts) => {
//       const postsDiv = document.getElementById("posts");
//       posts.forEach((p) => {
//         const div = document.createElement("div");
//         div.innerHTML = `<h3>${p.title}</h3><p>${p.content}</p>`;
//         postsDiv.appendChild(div);
//       });
//     });
// }

// // Create Post
// const postForm = document.getElementById("postForm");
// if (postForm) {
//   postForm.addEventListener("submit", async (e) => {
//     e.preventDefault();
//     const title = document.getElementById("title").value;
//     const content = document.getElementById("content").value;
//     const token = localStorage.getItem("token");

//     const res = await fetch(`${API_URL}/posts`, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`,
//       },
//       body: JSON.stringify({ title, content }),
//     });

//     const data = await res.json();
//     if (res.ok) {
//       window.location.href = "index.html";
//     } else {
//       alert(data.message);
//     }
//   });
// }

// // Logout
// function logout() {
//   localStorage.removeItem("token");
//   window.location.href = "login.html";
// }
