
// ======================================
// CHINNU AI - CENTRAL VOICE CORE
// Personal assistant | Calls user Sir
// ======================================


const CHINNU_API_URL =
  "chinnu-api-key.yaswanthreddy2277-4e6.workers.dev"

const conversation = [];
const MAX_MESSAGES = 12;
let isBusy = false;






const assistant = document.querySelector(".assistant");
const coreButton = document.getElementById("coreButton");
const statusText = document.getElementById("status");
const reply = document.getElementById("reply");
const heard = document.getElementById("heard");
const hint = document.getElementById("hint");
const textInput = document.getElementById("textInput");
const sendButton = document.getElementById("sendButton");
const stopButton = document.getElementById("stopButton");

document.getElementById("year").textContent =
  new Date().getFullYear();

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

let recognition = null;
let isListening = false;

function setMode(mode, message) {
  assistant.classList.remove("listening", "thinking", "speaking");

  if (mode) assistant.classList.add(mode);
  if (message) statusText.textContent = message;
}

function speak(message) {
  if (!("speechSynthesis" in window)) {
    setMode("", "CHINNU IS READY");
    hint.textContent = "Speech output is not supported in this browser.";
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(message);
  utterance.lang = "en-IN";
  utterance.rate = 0.88;
  utterance.pitch = 0.75;
  utterance.volume = 1;

  const voices = window.speechSynthesis.getVoices();

  const selectedVoice =
    voices.find(v => /en-IN/i.test(v.lang)) ||
    voices.find(v => /en-GB/i.test(v.lang)) ||
    voices.find(v => /en-US/i.test(v.lang));

  if (selectedVoice) utterance.voice = selectedVoice;

  utterance.onstart = () => {
    setMode("speaking", "CHINNU IS SPEAKING");
  };

  utterance.onend = () => {
    setMode("", "READY FOR YOUR COMMAND, SIR");
  };

  utterance.onerror = () => {
    setMode("", "CHINNU IS READY");
  };

  window.speechSynthesis.speak(utterance);
}

function getResponse(input) {
  const text = input.toLowerCase().trim();

  if (/^(hi|hello|hey|good morning|good evening)\b/.test(text)) {
    return "Sir. CHINNU systems are online. How may I assist you?";
  }

  if (text.includes("your name") || text.includes("who are you")) {
    return "I am CHINNU, your personal digital assistant, Sir.";
  }

  if (text.includes("how are you")) {
    return "All systems are operating smoothly, Sir. I am ready to assist you.";
  }

  if (text.includes("time")) {
    return "The current time is " +
      new Date().toLocaleTimeString("en-IN") + ", Sir.";
  }

  if (text.includes("date") || text.includes("today")) {
    return "Today's date is " +
      new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
      }) + ", Sir.";
  }

  if (text.includes("thank")) {
    return "You're welcome, Sir. Always at your service.";
  }

  if (text.includes("who made you") || text.includes("creator")) {
    return "I am the CHINNU assistant project, created for you, Sir.";
  }

  if (text.includes("open youtube")) {
    window.open("https://www.youtube.com/", "_blank", "noopener");
    return "Opening YouTube, Sir.";
  }

  if (text.includes("open google")) {
    window.open("https://www.google.com/", "_blank", "noopener");
    return "Opening Google, Sir.";
  }

  if (text.includes("help")) {
    return "Certainly, Sir. Ask me my name, the time, today's date, or ask me to open Google or YouTube.";
  }

  return "I heard you, Sir. My current version uses demo responses. A real AI service needs to be connected before I can answer general questions intelligently.";
}

function processMessage(message) {
  if (!message || !message.trim()) return;

  const cleanMessage = message.trim();

  heard.textContent = "YOU: " + cleanMessage;
  setMode("thinking", "PROCESSING YOUR COMMAND");

  const response = getResponse(cleanMessage);

  reply.textContent = response;

  setTimeout(() => {
    speak(response);
  }, 350);
}

function startListening() {
  if (!recognition) {
    hint.textContent =
      "Voice recognition is unavailable in this browser. Please use the text box.";
    return;
  }

  if (isListening) {
    recognition.stop();
    return;
  }

  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }

  try {
    recognition.start();
  } catch (error) {
    hint.textContent =
      "Could not start microphone. Please try again.";
  }
}

// Set up speech recognition
if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.lang = "en-IN";
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    isListening = true;
    setMode("listening", "LISTENING TO SIR...");
    hint.textContent = "I am listening. Speak now, Sir.";
  };

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    processMessage(transcript);
  };

  recognition.onerror = (event) => {
    hint.textContent =
      "Microphone issue: " + event.error +
      ". Check browser microphone permission.";
  };

  recognition.onend = () => {
    isListening = false;

    if (assistant.classList.contains("listening")) {
      setMode("", "READY FOR YOUR COMMAND, SIR");
    }
  };
} else {
  hint.textContent =
    "This browser does not support speech recognition. Text chat is available.";
}

// Tap the central C core to talk
coreButton.addEventListener("click", startListening);

// Send typed commands
sendButton.addEventListener("click", () => {
  processMessage(textInput.value);
  textInput.value = "";
});

textInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    sendButton.click();
  }
});

// Stop listening and speaking
stopButton.addEventListener("click", () => {
  if (recognition && isListening) {
    recognition.stop();
  }

  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }

  isListening = false;
  setMode("", "READY FOR YOUR COMMAND, SIR");
  hint.textContent = "Voice stopped, Sir.";
});

// Initial greeting without automatic audio
reply.textContent =
  " Sir. I am CHINNU. Tap my central core to speak with me.";

setMode("", "READY FOR YOUR COMMAND, SIR");
