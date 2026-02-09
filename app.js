const API = "http://localhost:4000/api";

/* ===== TOKEN ===== */
function getToken() {
  return localStorage.getItem("token");
}

function saveToken(token) {
  localStorage.setItem("token", token);
}

function clearToken() {
  localStorage.removeItem("token");
}

/* ===== MENSAJES ===== */
function setMsg(text) {
  const el = document.getElementById("msg");
  if (el) el.textContent = text || "";
}

/* ===== REQUEST ===== */
async function request(path, options = {}) {
  const headers = options.headers || {};
  headers["Content-Type"] = "application/json";

  const token = getToken();
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(`${API}${path}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const msg = data?.error?.message || "Error en la solicitud";
    throw new Error(msg);
  }
  return data;
}

/* ===== LOGIN / REGISTER ===== */
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

if (loginForm && registerForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    setMsg("");

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    try {
      const r = await request("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password })
      });
      saveToken(r.token);
      window.location.href = "app.html";
    } catch (err) {
      setMsg(err.message);
    }
  });

  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    setMsg("");

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const password = document.getElementById("regPassword").value;

    try {
      await request("/auth/register", {
        method: "POST",
        body: JSON.stringify({ name, email, password })
      });
      setMsg("Registro correcto. Ahora inicia sesion.");
    } catch (err) {
      setMsg(err.message);
    }
  });
}

/* ===== TASKS ===== */
const taskList = document.getElementById("taskList");
const taskForm = document.getElementById("taskForm");
const logoutBtn = document.getElementById("logoutBtn");

async function loadTasks() {
  if (!taskList) return;
  taskList.innerHTML = "";

  try {
    const r = await request("/tasks", { method: "GET" });
    const tasks = r.data || [];

    for (let i = 0; i < tasks.length; i++) {
      taskList.appendChild(renderTaskItem(tasks[i]));
    }
  } catch (err) {
    setMsg(err.message);
  }
}

function renderTaskItem(task) {
  const li = document.createElement("li");
  li.className = "item";

  const left = document.createElement("div");
  left.className = "left";

  const badge = document.createElement("span");
  badge.className = "badge";
  badge.textContent = task.completed ? "Hecha" : "Pendiente";

  const title = document.createElement("strong");
  title.textContent = task.title;

  left.appendChild(badge);
  left.appendChild(title);

  const actions = document.createElement("div");
  actions.className = "actions";

  const toggleBtn = document.createElement("button");
  toggleBtn.className = "iconBtn";
  toggleBtn.textContent = task.completed ? "Desmarcar" : "Marcar";

  toggleBtn.addEventListener("click", async () => {
    setMsg("");
    try {
      await request(`/tasks/${task.id}`, {
        method: "PUT",
        body: JSON.stringify({
          title: task.title,
          completed: !task.completed
        })
      });
      loadTasks();
    } catch (err) {
      setMsg(err.message);
    }
  });

  const delBtn = document.createElement("button");
  delBtn.className = "iconBtn";
  delBtn.textContent = "Eliminar";

  delBtn.addEventListener("click", async () => {
    setMsg("");
    try {
      await request(`/tasks/${task.id}`, { method: "DELETE" });
      loadTasks();
    } catch (err) {
      setMsg(err.message);
    }
  });

  actions.appendChild(toggleBtn);
  actions.appendChild(delBtn);

  li.appendChild(left);
  li.appendChild(actions);

  return li;
}

if (taskForm && taskList) {
  taskForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    setMsg("");

    const title = document.getElementById("taskTitle").value.trim();
    if (!title) return;

    try {
      await request("/tasks", {
        method: "POST",
        body: JSON.stringify({ title })
      });
      document.getElementById("taskTitle").value = "";
      loadTasks();
    } catch (err) {
      setMsg(err.message);
    }
  });

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      clearToken();
      window.location.href = "index.html";
    });
  }

  loadTasks();
}
