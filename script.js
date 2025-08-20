document.getElementById("generateBtn").addEventListener("click", () => {
  const number = Math.floor(Math.random() * 10000000).toString().padStart(7, "0");
  document.getElementById("randomNumber").textContent = number;

  // 検索リンクを作成
  const searchDiv = document.getElementById("searchLink");
  const url = `https://www.google.com/search?q=${number}`;
  searchDiv.innerHTML = `<a href="${url}" target="_blank">「${number}」を検索</a>`;
});
