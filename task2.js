// CONTACT FORM VALIDATION
const contactForm = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const successMsg = document.getElementById("successMsg");

function validateEmail(value) {
  const pattern = /^[^s@]+@[^s@]+.[^s@]+$/;
  return pattern.test(value);
}

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  let valid = true;
  successMsg.textContent = "";

  // Clear old errors
  document.querySelectorAll(".error").forEach((el) => (el.textContent = ""));

  if (!nameInput.value.trim()) {
    document.getElementById("nameError").textContent = "Name is required.";
    valid = false;
  }

  if (!emailInput.value.trim()) {
    document.getElementById("emailError").textContent = "Email is required.";
    valid = false;
  } else if (!validateEmail(emailInput.value.trim())) {
    document.getElementById("emailError").textContent = "Enter a valid email.";
    valid = false;
  }

  if (!messageInput.value.trim()) {
    document.getElementById("messageError").textContent = "Message is required.";
    valid = false;
  }

  if (valid) {
    successMsg.textContent = "Form submitted successfully (demo only).";
    contactForm.reset();
  }
});

// TO‑DO LIST
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

function createTask(text) {
  const li = document.createElement("li");
  li.className = "task-item";

  const span = document.createElement("span");
  span.textContent = text;

  const actions = document.createElement("div");
  actions.className = "task-actions";

  const doneBtn = document.createElement("button");
  doneBtn.textContent = "Done";
  doneBtn.addEventListener("click", () => {
    li.classList.toggle("completed");
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", () => {
    taskList.removeChild(li);
  });

  actions.appendChild(doneBtn);
  actions.appendChild(deleteBtn);
  li.appendChild(span);
  li.appendChild(actions);
  taskList.appendChild(li);
}

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;
  createTask(text);
  taskInput.value = "";
}

addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});