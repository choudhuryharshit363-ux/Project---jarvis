
const API_URL = "https://jarvis-ai-backend-vwfk.onrender.com";

const chatWindow = document.getElementById("chatWindow");
const form = document.getElementById("chatForm");
const input = document.getElementById("messageInput");
const micButton = document.getElementById("micButton");
const voiceStatus = document.getElementById("voiceStatus");

let conversation = [];
let isThinking = false;

function addMessage(role, text) {
  const row = document.createElement("div");
  row.className = `message ${role}`;

  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = role === "assistant" ? "J" : "YOU";

  const bubble = document.createElement("div");
  bubble.className = "bubble";

  const label = document.createElement("b");
  label.textContent = role === "assistant" ? "JARVIS" : "YOU";

  const body = document.createElement("p");
  body.textContent = text;

  bubble.append(label, body);
  row.append(avatar, bubble);
  chatWindow.append(row);

  chatWindow.scrollTop = chatWindow.scrollHeight;
}

async function askJarvis(message) {
  if (isThinking) return;

  isThinking = true;
  conversation.push({ role: "user", content: message });

  try {
    const response = await fetch(`${API_URL}/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        messages: conversation.slice(-20)
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "AI service unavailable.");
    }

    const reply = data.reply || "I couldn't generate a response.";

    conversation.push({
      role: "assistant",
      content: reply
    });

    addMessage("assistant", reply);

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const speech = new SpeechSynthesisUtterance(reply);
      speech.lang = "en-IN";
      window.speechSynthesis.speak(speech);
    }

  } catch (error) {
    addMessage(
      "assistant",
      "I'm having trouble connecting to my AI brain. " + error.message
    );
  } finally {
    isThinking = false;
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const message = input.value.trim();

  if (!message || isThinking) return;

  addMessage("user", message);
  input.value = "";

  await askJarvis(message);
});

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {
  const recognition = new SpeechRecognition();
  recognition.lang = "en-IN";
  recognition.continuous = false;

  recognition.onstart = () => {
    micButton.classList.add("listening");
    voiceStatus.textContent = "LISTENING";
  };

  recognition.onend = () => {
    micButton.classList.remove("listening");
    voiceStatus.textContent = "VOICE INPUT READY";
  };

  recognition.onresult = (event) => {
    input.value = event.results[0][0].transcript;
    form.requestSubmit();
  };

  micButton.addEventListener("click", () => {
    recognition.start();
  });

} else {
  micButton.disabled = true;
  voiceStatus.textContent = "VOICE INPUT NOT SUPPORTED";
}

function updateClock() {
  const clock = document.getElementById("clock");

  if (clock) {
    clock.textContent = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });
  }
}

updateClock();
setInterval(updateClock, 30000);
