
const chatWindow = document.getElementById('chatWindow');
const form = document.getElementById('chatForm');
const input = document.getElementById('messageInput');
const micButton = document.getElementById('micButton');
const voiceStatus = document.getElementById('voiceStatus');

function addMessage(role, text) {
  const row = document.createElement('div');
  row.className = `message ${role}`;

  const avatar = document.createElement('div');
  avatar.className = 'avatar';
  avatar.textContent = role === 'assistant' ? 'J' : 'YOU';

  const bubble = document.createElement('div');
  bubble.className = 'bubble';

  const label = document.createElement('b');
  label.textContent = role === 'assistant' ? 'JARVIS' : 'YOU';

  const body = document.createElement('p');
  body.textContent = text;

  bubble.append(label, body);
  row.append(avatar, bubble);
  chatWindow.append(row);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function demoReply(message) {
  const lower = message.toLowerCase();

  if (lower.includes('hello') || lower.includes('hi'))
    return 'Hello! JARVIS is online.';

  if (lower.includes('time'))
    return `The current time is ${new Date().toLocaleTimeString()}.`;

  if (lower.includes('date'))
    return `Today is ${new Date().toLocaleDateString()}.`;

  if (lower.includes('who are you'))
    return 'I am JARVIS, your personal AI assistant.';

  return 'Instruction received. My full AI brain will be connected in our next upgrade.';
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const message = input.value.trim();
  if (!message) return;

  addMessage('user', message);
  input.value = '';

  setTimeout(() => {
    const reply = demoReply(message);
    addMessage('assistant', reply);

    if ('speechSynthesis' in window) {
      const speech = new SpeechSynthesisUtterance(reply);
      speech.lang = 'en-IN';
      window.speechSynthesis.speak(speech);
    }
  }, 350);
});

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {
  const recognition = new SpeechRecognition();
  recognition.lang = 'en-IN';

  recognition.onstart = () => {
    micButton.classList.add('listening');
    voiceStatus.textContent = 'LISTENING';
  };

  recognition.onend = () => {
    micButton.classList.remove('listening');
    voiceStatus.textContent = 'VOICE INPUT READY';
  };

  recognition.onresult = (event) => {
    input.value = event.results[0][0].transcript;
  };

  micButton.addEventListener('click', () => recognition.start());
} else {
  micButton.disabled = true;
  voiceStatus.textContent = 'VOICE INPUT NOT SUPPORTED';
}

function updateClock() {
  document.getElementById('clock').textContent =
    new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    });
}

updateClock();
setInterval(updateClock, 30000);
