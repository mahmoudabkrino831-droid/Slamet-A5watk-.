const API_URL = "https://script.google.com/macros/s/AKfycbzq3kwY98UIAwDrDkTKPS4b2BVixLTkIPN7aai8ZUnIx7B1Hs_3_R6oaksK1U7u2k_O/exec";

document.getElementById("attendanceForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const formData = new FormData(this);
  fetch(API_URL, { method: "POST", body: formData })
    .then(res => res.text())
    .then(data => { document.getElementById("msg").innerText = data; })
    .catch(err => { document.getElementById("msg").innerText = "حدث خطأ في الاتصال"; });
});