// Contact Form Validation
document.getElementById("contactForm").addEventListener("submit", function (e) {
  const email = document.getElementById("email").value;
  if (!email.includes("@")) {
    alert("Invalid email format.");
    e.preventDefault();
  }
});

// To-Do List Logic
function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();

  if (taskText === "") return;

  const li = document.createElement("li");
  li.textContent = taskText;

  li.onclick = function () {
    li.remove(); // Remove task on click
  };

  document.getElementById("taskList").appendChild(li);
  input.value = "";
}
