// SAWA HAVEN - COUNSELOR LOGIN
document.getElementById('counselorLoginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('counselorEmail').value;
  const password = document.getElementById('counselorPassword').value;
  
  console.log("Counselor login attempt:", email);
  
  auth.signInWithEmailAndPassword(email, password)
    .then((userCredential) => {
      console.log("Counselor signed in:", userCredential.user.uid);
      // Later we'll check if they're actually a counselor in Firestore
      // For now, go straight to dashboard for demo
      window.location.href = 'counselor-dashboard.html';
    })
    .catch((error) => {
      console.log("Counselor login error:", error.message);
      alert("Login failed: " + error.message);
    });
});