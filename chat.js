// SAWA HAVEN - CHAT - HARDCODED FOR TESTING
let currentUser = null;
let counselorId = null;

const fakeCounselors = {
  'test1': { name: 'Dr. Amina N.', isOnline: true },
  'test2': { name: 'Sister Marie K.', isOnline: true },
  'test3': { name: 'Elder Jean P.', isOnline: false }
};

auth.onAuthStateChanged((user) => {
  if (!user) {
    window.location.href = 'index.html';
  } else {
    currentUser = user;
    initChat();
  }
});

// PANIC BUTTON
document.getElementById('panicBtn').addEventListener('click', () => {
  window.location.replace('https://www.google.com');
});

// BACK BUTTON
document.getElementById('backBtn').addEventListener('click', () => {
  window.location.href = 'user-dashboard.html';
});

function initChat() {
  const params = new URLSearchParams(window.location.search);
  counselorId = params.get('counselor');
  
  // Use fake data instead of Firestore
  const counselor = fakeCounselors[counselorId];
  if (counselor) {
    document.getElementById('counselorName').textContent = counselor.name;
    document.getElementById('counselorStatus').textContent = counselor.isOnline ? '🟢 Online' : '⚫ Offline';
  } else {
    document.getElementById('counselorName').textContent = 'Test Counselor';
    document.getElementById('counselorStatus').textContent = '🟢 Online';
  }
  
  document.getElementById('messagesContainer').innerHTML = '<div class="system-msg">Chat connected. Messages won\'t save yet — this is just a UI test.</div>';
}

// SEND MESSAGE - FAKE
document.getElementById('sendBtn').addEventListener('click', sendMessage);
document.getElementById('messageInput').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') sendMessage();
});

function sendMessage() {
  const input = document.getElementById('messageInput');
  const text = input.value.trim();
  if (!text) return;
  
  const container = document.getElementById('messagesContainer');
  const msgDiv = document.createElement('div');
  msgDiv.className = 'msg msg-user';
  msgDiv.textContent = text;
  container.appendChild(msgDiv);
  
  input.value = '';
  container.scrollTop = container.scrollHeight;
  
  // Fake counselor reply after 1 sec
  setTimeout(() => {
    const replyDiv = document.createElement('div');
    replyDiv.className = 'msg msg-counselor';
    replyDiv.textContent = "I hear you. This is a test reply. When we connect Firestore, real counselors will answer.";
    container.appendChild(replyDiv);
    container.scrollTop = container.scrollHeight;
  }, 1000);
}