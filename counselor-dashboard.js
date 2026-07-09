// SAWA HAVEN - COUNSELOR DASHBOARD
let isOnline = true;

auth.onAuthStateChanged((user) => {
  if (!user) {
    window.location.href = 'counselor-login.html';
  } else {
    console.log("Counselor dashboard: Logged in", user.uid);
    // Later we'll load real waiting users from Firestore
  }
});

document.getElementById('counselorLogoutBtn').addEventListener('click', () => {
  auth.signOut();
  window.location.href = 'counselor-login.html';
});

document.getElementById('onlineToggle').addEventListener('click', () => {
  isOnline = !isOnline;
  const btn = document.getElementById('onlineToggle');
  if (isOnline) {
    btn.className = 'status-btn online';
    btn.innerHTML = '🟢 Online';
  } else {
    btn.className = 'status-btn offline';
    btn.innerHTML = '⚫ Offline';
  }
  console.log("Counselor status:", isOnline);
  // Later we'll update Firestore: counselors/{uid} -> isOnline: true/false
});

function acceptChat(chatId) {
  console.log("Accepting chat:", chatId);
  window.location.href = `chat.html?chat=${chatId}&role=counselor`;
}