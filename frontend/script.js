const API_URL = "https://medical-portal-wo66.onrender.com";

function login() {
  localStorage.setItem("patient", "true");
  window.location = "dashboard.html";
}
function loadRecords() {
  const consent = document.getElementById("consent").checked;

  fetch(`${API_URL}/records?consent=${consent}`)
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById("timeline");
      list.innerHTML = "";

      if (data.message) {
        alert(data.message);
        return;
      }

      data.forEach(r => {
        list.innerHTML += `<li>${r.date} - ${r.summary} (${r.hospital})</li>`;
      });
    });
}

function emergency() {
  fetch(`${API_URL}/emergency`, {
    method: "POST"
  })
    .then(res => res.json())
    .then(data => alert("🚨 " + data.message));
}

