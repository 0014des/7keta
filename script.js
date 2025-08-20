document.getElementById("generateBtn").addEventListener("click", () => {
  const number = Math.floor(Math.random() * 10000000).toString().padStart(7, "0");
  document.getElementById("randomNumber").textContent = number;
});
