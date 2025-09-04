const token = localStorage.getItem("token");
let userId = null;

// Decode JWT token
if (token) {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    userId = payload.id;
  } catch (err) {
    console.error("Token parse error:", err);
  }
}

// Make functions global so inline onclick works
window.addComment = addComment;
window.deleteComment = deleteComment;
window.editPost = editPost;
window.deletePost = deletePost;

// Protect Create Post button
document.getElementById("createPostBtn").addEventListener("click", () => {
  if (token) window.location.href = "create-post.html";
  else { alert("You must login!"); window.location.href = "login.html"; }
});

// Change Login button to Logout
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

// Load posts
export async function loadPosts() {
  try {
    const res = await fetch("http://localhost:5000/api/posts");
    const posts = await res.json();
    const postsContainer = document.getElementById("postsContainer");
    postsContainer.innerHTML = "";

    posts.forEach(post => {
      const col = document.createElement("div");
      col.classList.add("col-md-6");

      let postButtons = "";
      if (userId && post.author && post.author._id === userId) {
        postButtons = `
          <div class="mt-3">
            <button class="btn btn-warning btn-sm me-2" onclick="editPost('${post._id}')">Edit</button>
            <button class="btn btn-danger btn-sm" onclick="deletePost('${post._id}')">Delete</button>
          </div>
        `;
      }

      col.innerHTML = `
        <div class="card shadow-sm">
          <div class="card-body">
            <h5 class="card-title">${post.title}</h5>
            <p class="card-text">${post.content}</p>
            <small class="text-muted">By ${post.author?.name || "Unknown"}</small>
            ${postButtons}

            <!-- Comment Section -->
            <ul id="comments-${post._id}" class="list-group list-group-flush mt-3"></ul>
            ${token ? `<input type="text" id="comment-input-${post._id}" class="form-control mt-2" placeholder="Write a comment...">
            <button class="btn btn-primary btn-sm mt-2" onclick="addComment('${post._id}')">Comment</button>` : ""}
          </div>
        </div>
      `;

      postsContainer.appendChild(col);
      loadComments(post._id);
    });
  } catch (err) {
    console.error("Error loading posts:", err);
  }
}

// Post CRUD
export async function editPost(id) {
  const newTitle = prompt("Enter new title:");
  const newContent = prompt("Enter new content:");
  if (!newTitle || !newContent) return;

  try {
    const res = await fetch(`http://localhost:5000/api/posts/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ title: newTitle, content: newContent })
    });
    if (res.ok) { alert("Post updated!"); loadPosts(); }
    else { const data = await res.json(); alert(data.message || "Update failed"); }
  } catch { alert("Error updating post"); }
}

export async function deletePost(id) {
  if (!confirm("Delete this post?")) return;
  try {
    const res = await fetch(`http://localhost:5000/api/posts/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
    if (res.ok) { alert("Post deleted!"); loadPosts(); }
    else { const data = await res.json(); alert(data.message || "Delete failed"); }
  } catch { alert("Error deleting post"); }
}

// Comments
export async function loadComments(postId) {
  try {
    const res = await fetch(`http://localhost:5000/api/comments/${postId}`);
    const comments = await res.json();
    const ul = document.getElementById(`comments-${postId}`);
    ul.innerHTML = "";

    comments.forEach(c => {
      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center";
      li.innerHTML = `
        <span>${c.author?.userid || "Unknown"}: ${c.text}</span>
        ${userId && c.author?._id === userId ? `<button class="btn btn-sm btn-danger" onclick="deleteComment('${c._id}', '${postId}')">Delete</button>` : ""}
      `;
      ul.appendChild(li);
    });
  } catch (err) { console.error("Error loading comments:", err); }
}

export async function addComment(postId) {
  const input = document.getElementById(`comment-input-${postId}`);
  const text = input.value.trim();
  if (!text) return;

  try {
    const res = await fetch(`http://localhost:5000/api/comments/${postId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ text })
    });
    if (!res.ok) throw new Error("Failed to add comment");
    input.value = "";
    loadComments(postId);
  } catch (err) { alert(err.message); }
}

export async function deleteComment(commentId, postId) {
  if (!confirm("Delete this comment?")) return;
  try {
    const res = await fetch(`http://localhost:5000/api/comments/delete/${commentId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    });
    if (!res.ok) throw new Error("Failed to delete comment");
    loadComments(postId);
  } catch (err) { alert(err.message); }
}

// Initial load
loadPosts();
