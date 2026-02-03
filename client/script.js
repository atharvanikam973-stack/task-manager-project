const API = "http://localhost:5000/api";

/* REGISTER USER */
async function registerUser() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch(`${API}/users/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password })
  });

  const data = await res.json();
  document.getElementById("userResult").innerText = JSON.stringify(data);
}

/* ADD TASK */
async function addTask() {
  const userId = document.getElementById("userId").value;
  const title = document.getElementById("title").value;
  const deadline = document.getElementById("deadline").value;

  const res = await fetch(`${API}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, title, deadline })
  });

  const data = await res.json();
  document.getElementById("taskResult").innerText = data.message;
}

/* GET TASKS */
async function getTasks() {
  const userId = document.getElementById("viewUserId").value;

  const res = await fetch(`${API}/tasks/${userId}`);
  const tasks = await res.json();

  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach(task => {
    const li = document.createElement("li");
    li.innerText = `${task.title} | ${task.status}`;
    list.appendChild(li);
  });
}