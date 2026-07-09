// SAWA HAVEN - USER DASHBOARD - FIREBASE ON
auth.onAuthStateChanged((user) => {
  if (!user) {
    window.location.href = 'index.html';
  } else {
    console.log("Dashboard: User logged in:", user.uid);
    loadCounselors();
  }
});

// PANIC BUTTON
document.getElementById('panicBtn').addEventListener('click', () => {
  window.location.replace('https://www.google.com');
});

document.getElementById('logoutBtn').addEventListener('click', () => {
  auth.signOut();
  window.location.href = 'index.html';
});

document.getElementById('languageFilter').addEventListener('change', () => {
  loadCounselors();
});

function loadCounselors() {
  console.log("Dashboard: Loading counselors from Firestore...");
  const selectedLang = document.getElementById('languageFilter').value;
  const listDiv = document.getElementById('counselorsList');
  listDiv.innerHTML = '<div class="loading">Loading counselors...</div>';
  
  let query = db.collection('counselors').where('isActive', '==', true);
  
  if (selectedLang !== 'all') {
    query = query.where('languages', 'array-contains', selectedLang);
  }
  
  query.get().then((snapshot) => {
    console.log("Dashboard: Got snapshot. Empty?", snapshot.empty, "Size:", snapshot.size);
    
    if (snapshot.empty) {
      listDiv.innerHTML = `
                <div class="empty-state">
                    <h3>No counselors online yet</h3>
                    <p>Add a counselor in Firestore to test.</p>
                    <p><strong>Crisis? Call 988 or text HOME to 741741</strong></p>
                </div>`;
      return;
    }
    
    listDiv.innerHTML = '';
    snapshot.forEach((doc) => {
      const c = doc.data();
      const card = `
                <div class="counselor-card">
                    <h3>${c.name}</h3>
                    <p class="languages">🗣️ ${c.languages.join(', ')}</p>
                    <p class="specialty">${c.specialty}</p>
                    <span class="status ${c.isOnline ? 'online' : 'offline'}">
                        ${c.isOnline ? '🟢 Online now' : '⚫ Offline'}
                    </span>
                    <button class="btn-primary" onclick="startChat('${doc.id}')" ${!c.isOnline ? 'disabled' : ''}>
                        Start Anonymous Chat
                    </button>
                </div>`;
      listDiv.innerHTML += card;
    });
  }).catch((error) => {
    console.log("Dashboard: FIRESTORE ERROR:", error);
    listDiv.innerHTML = `<p style="color:red">Error: ${error.message}</p>`;
  });
}

function startChat(counselorId) {
  window.location.href = `chat.html?counselor=${counselorId}`;
}
function continueChat() {
  
  const selected =
    sessionStorage.getItem("sawa_selected_counselor");
  
  if (selected) {
    
    document.getElementById("chatContainer").scrollIntoView({
      behavior: "smooth"
    });
    
  } else {
    
    alert("Please choose a counselor first.");
    
  }
  
}