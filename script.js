function send() {
  const msg = document.getElementById("msg").value;
  const box = document.getElementById("box");
  box.innerHTML += `<div class="user">You: ${msg}</div>`;
  box.innerHTML += `<div class="ai">AI: Backend connect pending...</div>`;
}
