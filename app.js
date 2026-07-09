function toggleSheath() {
    const ps = document.getElementById('panic-screen');
    ps.style.display = (ps.style.display === 'flex') ? 'none' : 'flex';
}

// Data Handling
function getCounselors() { return JSON.parse(localStorage.getItem('counselors') || '[]'); }

// Pre-load Default Counselors for Pitch
if(getCounselors().length === 0) {
    const defaults = [
        {name: "Dr. Amadine", langs: "Kom, English", pin: "1234"},
        {name: "Mme. Ngono", langs: "Ewondo, French", pin: "1234"},
        {name: "Sister Claire", langs: "Douala, French", pin: "1234"}
    ];
    localStorage.setItem('counselors', JSON.stringify(defaults));
}

function userRegister() {
    const user = {
        nick: document.getElementById('nick').value,
        lang: document.getElementById('lang').value,
        pin: document.getElementById('pin').value
    };
    if(!user.nick || !user.pin) return alert("Fill all fields");
    localStorage.setItem('currentUser', JSON.stringify(user));
    location.href = 'user-dashboard.html';
}

function sendMsg(sender) {
    const input = document.getElementById('msg-input');
    const chatKey = localStorage.getItem('activeChat');
    let msgs = JSON.parse(localStorage.getItem(chatKey) || '[]');
    msgs.push({sender, text: input.value});
    localStorage.setItem(chatKey, JSON.stringify(msgs));
    input.value = '';
    loadMsgs();
}

function loadMsgs() {
    const box = document.getElementById('chat-box');
    if(!box) return;
    const chatKey = localStorage.getItem('activeChat');
    const msgs = JSON.parse(localStorage.getItem(chatKey) || '[]');
    box.innerHTML = msgs.map(m => `<div class="m-${m.sender === 'user' ? 'u' : 'c'}">${m.text}</div>`).join('');
    box.scrollTop = box.scrollHeight;
}
