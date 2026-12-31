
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
async function getResponse(input) {

  const messages = [
    ...conversation,
    {
      role: "user",
      text: input
    }
  ].slice(-MAX_MESSAGES);

  const response = await fetch(CHINNU_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      messages: messages
    })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.error || "AI connection failed."
    );
  }

  if (!data.reply) {
    throw new Error("No response received from Gemini.");
  }

  conversation.push(
    { role: "user", text: input },
    { role: "model", text: data.reply }
  );

  while (conversation.length > MAX_MESSAGES) {
    conversation.shift();
  }

  return data.reply;
}

async function processMessage(message) {

  if (!message || !message.trim() || isBusy) return;

  const cleanMessage = message.trim();

  heard.textContent = "YOU: " + cleanMessage;
  reply.textContent = "Thinking, Sir...";

  setMode("thinking", "CHINNU IS THINKING");

  isBusy = true;
  sendButton.disabled = true;

  try {

    const response = await getResponse(cleanMessage);

    reply.textContent = response;

    speak(response);

  } catch (error) {

    console.error(error);

    const errorMessage =
      error.message || "AI connection problem, Sir.";

    reply.textContent = errorMessage;

    speak(errorMessage);

  } finally {

    isBusy = false;
    sendButton.disabled = false;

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
