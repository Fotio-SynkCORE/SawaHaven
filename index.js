// SAWA HAVEN - ANONYMOUS LOGIN
document.getElementById('enterBtn').addEventListener('click', () => {
  const btn = document.getElementById('enterBtn');
  btn.textContent = 'Entering safely...';
  btn.disabled = true;
  
  auth.signInAnonymously()
    .then(() => {
      window.location.href = 'user-dashboard.html';
    })
    .catch((error) => {
      alert('Error: ' + error.message);
      btn.textContent = 'Enter Sawa Haven Anonymously';
      btn.disabled = false;
    });
});

console.log("Login page ready ✅");