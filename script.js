
// ================================================
// CHINNU AI - CENTRAL VOICE CORE
// Personal AI Assistant | Calls user Sir
// Gemini AI + Voice Recognition + Speech Output
// ================================================

// YOUR CLOUDFLARE WORKER URL
const CHINNU_API_URL =
  "https://chinnu-api-key.yaswanthreddy2277-4e6.workers.dev";

// AI SETTINGS
const MAX_MESSAGES = 12;
const MAX_INPUT_LENGTH = 4000;

let conversation = [];
let isBusy = false;
let isListening = false;
let recognition = null;

// HTML ELEMENTS
const assistant = document.querySelector(".assistant");
const coreButton = document.getElementById("coreButton");
const statusText = document.getElementById("status");
const reply = document.getElementById("reply");
const heard = document.getElementById("heard");
const hint = document.getElementById("hint");
const textInput = document.getElementById("textInput");
const sendButton = document.getElementById("sendButton");
const stopButton = document.getElementById("stopButton");

// CHECK WEBSITE ELEMENTS
if (
  !assistant ||
  !coreButton ||
  !statusText ||
  !reply ||
  !heard ||
  !hint ||
  !textInput ||
  !sendButton ||
  !stopButton
) {
  console.error("CHINNU: Required HTML elements are missing.");
  throw new Error("CHINNU HTML elements not found.");
}

// YEAR
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// SPEECH RECOGNITION SUPPORT
const SpeechRecognition =
  window.SpeechRecognition ||
  window.webkitSpeechRecognition;

// ================================================
// CENTRAL CORE STATUS
// ================================================

function setMode(mode = "", message = "") {
  assistant.classList.remove(
    "listening",
    "thinking",
    "speaking"
  );

  if (mode) {
    assistant.classList.add(mode);
  }

  if (message) {
    statusText.textContent = message;
  }
}

// ================================================
// CHINNU VOICE ENGINE
// ================================================

function speak(message) {
  if (!("speechSynthesis" in window)) {
    hint.textContent =
      "Speech output is not supported in this browser.";

    setMode("", "CHINNU IS READY");
    return;
  }

  window.speechSynthesis.cancel();

  const utterance =
    new SpeechSynthesisUtterance(message);

  utterance.lang = "en-IN";
  utterance.rate = 0.88;
  utterance.pitch = 0.75;
  utterance.volume = 1;

  const voices =
    window.speechSynthesis.getVoices();

  const selectedVoice =
    voices.find(v => /en-IN/i.test(v.lang)) ||
    voices.find(v => /en-GB/i.test(v.lang)) ||
    voices.find(v => /en-US/i.test(v.lang));

  if (selectedVoice) {
    utterance.voice = selectedVoice;
  }

  utterance.onstart = () => {
    setMode("speaking", "CHINNU IS SPEAKING");
  };

  utterance.onend = () => {
    setMode("", "READY FOR YOUR COMMAND, SIR");
  };

  utterance.onerror = (event) => {
    console.error("Voice error:", event.error);
    setMode("", "CHINNU IS READY");
  };

  window.speechSynthesis.speak(utterance);
}

// ================================================
// GEMINI AI CONNECTION
// ================================================

async function getResponse(input) {
  const messages = [
    ...conversation,
    {
      role: "user",
      text: input
    }
  ].slice(-MAX_MESSAGES);

  const controller = new AbortController();

  const timeout = setTimeout(() => {
    controller.abort();
  }, 30000);

  try {
    const response = await fetch(CHINNU_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        messages: messages
      }),
      signal: controller.signal
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.error || "Gemini connection failed."
      );
    }

    if (
      typeof data.reply !== "string" ||
      !data.reply.trim()
    ) {
      throw new Error("Gemini returned no response.");
    }

    // SAVE CONVERSATION MEMORY
    conversation.push(
      {
        role: "user",
        text: input
      },
      {
        role: "model",
        text: data.reply
      }
    );

    while (conversation.length > MAX_MESSAGES) {
      conversation.shift();
    }

    return data.reply.trim();

  } finally {
    clearTimeout(timeout);
  }
}

// ================================================
// MESSAGE PROCESSING
// ================================================

async function processMessage(message) {
  if (
    !message ||
    !message.trim() ||
    isBusy
  ) {
    return;
  }

  const cleanMessage = message.trim();

  if (cleanMessage.length > MAX_INPUT_LENGTH) {
    reply.textContent =
      "Please keep your message below 4000 characters, Sir.";
    return;
  }

  heard.textContent = "YOU: " + cleanMessage;
  reply.textContent = "Thinking, Sir...";
  hint.textContent = "Processing your command...";

  setMode("thinking", "CHINNU IS THINKING");

  isBusy = true;
  sendButton.disabled = true;

  try {
    const response = await getResponse(cleanMessage);

    reply.textContent = response;
    hint.textContent = "Response received successfully.";

    speak(response);

  } catch (error) {
    console.error("CHINNU AI ERROR:", error);

    let errorMessage =
      "Sorry, Sir. I cannot connect to my AI brain right now.";

    if (error.name === "AbortError") {
      errorMessage =
        "The AI request timed out, Sir. Please try again.";
    } else if (error.message) {
      errorMessage = error.message;
    }

    reply.textContent = errorMessage;
    hint.textContent = "AI connection problem.";

    speak(errorMessage);

  } finally {
    isBusy = false;
    sendButton.disabled = false;
  }
}

// ================================================
// MICROPHONE ENGINE
// ================================================

function startListening() {
  if (!recognition) {
    hint.textContent =
      "Voice recognition is unavailable. Please use text chat.";
    return;
  }

  if (isListening || isBusy) {
    return;
  }

  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }

  try {
    recognition.start();
  } catch (error) {
    console.error("Microphone error:", error);
    hint.textContent =
      "Could not start microphone. Try again, Sir.";
  }
}

// ================================================
// SPEECH RECOGNITION SETUP
// ================================================

if (SpeechRecognition) {
  recognition = new SpeechRecognition();

  recognition.lang = "en-IN";
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    isListening = true;

    setMode(
      "listening",
      "LISTENING TO SIR..."
    );

    hint.textContent =
      "I am listening. Speak now, Sir.";
  };

  recognition.onresult = (event) => {
    const transcript =
      event.results[0][0].transcript;

    processMessage(transcript);
  };

  recognition.onerror = (event) => {
    isListening = false;

    console.error(
      "Recognition error:",
      event.error
    );

    hint.textContent =
      "Microphone issue: " + event.error +
      ". Check microphone permission.";
  };

  recognition.onend = () => {
    isListening = false;

    if (
      assistant.classList.contains("listening")
    ) {
      setMode(
        "",
        "READY FOR YOUR COMMAND, SIR"
      );
    }
  };

} else {
  hint.textContent =
    "Voice recognition is not supported in this browser. Text chat is available.";
}

// ================================================
// CENTRAL CORE BUTTON
// ================================================

coreButton.addEventListener("click", () => {
  startListening();
});

// ================================================
// TEXT CHAT BUTTON
// ================================================

sendButton.addEventListener("click", () => {
  const message = textInput.value.trim();

  if (!message || isBusy) return;

  textInput.value = "";

  processMessage(message);
});

// ENTER KEY
textInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    sendButton.click();
  }
});

// ================================================
// STOP BUTTON
// ================================================

stopButton.addEventListener("click", () => {
  if (recognition && isListening) {
    recognition.stop();
  }

  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }

  isListening = false;

  setMode(
    "",
    "READY FOR YOUR COMMAND, SIR"
  );

  hint.textContent =
    "Voice stopped, Sir.";
});

// ================================================
// INITIAL GREETING
// ================================================

reply.textContent =
  "Greetings, Sir. I am CHINNU. Tap my central core to speak with me.";

heard.textContent = "CHINNU SYSTEM INITIALIZED";

hint.textContent =
  "Your personal AI assistant is ready.";

setMode(
  "",
  "READY FOR YOUR COMMAND, SIR"
);

// ================================================
// CHINNU CENTRAL VOICE CORE ONLINE
// ================================================
