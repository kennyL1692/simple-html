// Click counter
let count = 0;
const countEl = document.getElementById("count");

document.getElementById("clickBtn").addEventListener("click", () => {
  count++;
  countEl.textContent = count;
});

document.getElementById("resetBtn").addEventListener("click", () => {
  count = 0;
  countEl.textContent = count;
});

// Greeting
const nameInput = document.getElementById("nameInput");
const greetingEl = document.getElementById("greeting");

function greet() {
  const name = nameInput.value.trim();
  greetingEl.textContent = name ? `Hello, ${name}! 👋` : "Please type your name first.";
}

document.getElementById("greetBtn").addEventListener("click", greet);
nameInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") greet();
});
