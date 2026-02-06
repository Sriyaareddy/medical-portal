function login() {
  localStorage.setItem("patient", "true");
  window.location = "dashboard.html";
}
function loadRecords() {
  const consent = document.getElementById("consent").checked;

  fetch(`http://localhost:3000/records?consent=${consent}`)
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
  fetch("http://localhost:3000/emergency", {
    method: "POST"
  })
    .then(res => res.json())
    .then(data => alert("🆘 " + data.message));
}
