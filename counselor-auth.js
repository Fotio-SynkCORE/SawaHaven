document.getElementById('counselorLoginForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  var name = document.getElementById('counselorName').value.trim();
  var email = document.getElementById('counselorEmail').value.trim().toLowerCase();
  var password = document.getElementById('counselorPassword').value;
  var langCheckboxes = document.querySelectorAll('input[name="counselorLang"]:checked');
  var languages = Array.from(langCheckboxes).map(cb => cb.value);
  
  // Validation
  if (!name) {
    alert('Please enter your name');
    return;
  }
  if (!email) {
    alert('Please enter your email');
    return;
  }
  if (password.length < 6) {
    alert('Password must be 6+ characters');
    return;
  }
  if (languages.length === 0) {
    alert('Please select at least 1 language you speak');
    return;
  }
  
  // Get existing counselors or create new array
  var counselors = JSON.parse(localStorage.getItem('sawa_counselors') || '[]');
  
  // Remove old entry if counselor already exists, then add updated version
  counselors = counselors.filter(c => c.email !== email);
  counselors.push({
    name: name,
    email: email,
    languages: languages,
    joinedDate: new Date().toISOString()
  });
  
  // Save to localStorage - this is the "database" of all counselors
  localStorage.setItem('sawa_counselors', JSON.stringify(counselors));
  
  // Save to sessionStorage - this is the current logged-in counselor
  sessionStorage.setItem('sawa_counselor_email', email);
  sessionStorage.setItem('sawa_counselor_name', name);
  sessionStorage.setItem('sawa_counselor_languages', JSON.stringify(languages));
  sessionStorage.setItem('sawa_role', 'counselor');
  
  // Redirect to dashboard
  window.location.href = 'counselor-dashboard.html';
});