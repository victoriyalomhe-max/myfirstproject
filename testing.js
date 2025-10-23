// Get elements
const addBtn = document.getElementById("addBtn");
const themeToggle= document.getElementById("themeToggle")
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Add event listener
addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

// Function to add a new task
function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // Create a new list item
  const li = document.createElement("li");

  // Task + timestamp container
  const textContainer = document.createElement("div");

  const taskSpan = document.createElement("span");
  taskSpan.textContent = taskText;

  // Add date and time
  const now = new Date();
  const formattedTime = now.toLocaleString();
  const timeSpan = document.createElement("small");
  timeSpan.textContent = `Added: ${formattedTime}`;

  textContainer.appendChild(taskSpan);
  textContainer.appendChild(timeSpan);

  // Buttons
  const btnContainer = document.createElement("div");

  const doneBtn = document.createElement("button");
  doneBtn.textContent = "Done";
  doneBtn.style.backgroundColor = "green";
  doneBtn.style.marginRight = "5px";
  doneBtn.addEventListener("click", () => {
    doneBtn.textContent = "👍";
    taskSpan.style.textDecoration = "line-through";
    taskSpan.style.opacity = "0.7";
    doneBtn.disabled = true;
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.style.backgroundColor = "red";
  deleteBtn.addEventListener("click", () => li.remove());

  btnContainer.appendChild(doneBtn);
  btnContainer.appendChild(deleteBtn);

  li.appendChild(textContainer);
  li.appendChild(btnContainer);

  taskList.appendChild(li);
  taskInput.value = "";
}
