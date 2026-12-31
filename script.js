
// CHINNU AI - Interactive Voice Assistant Demo

const loader = document.getElementById("loader");
const micButton = document.getElementById("micButton");
const stopButton = document.getElementById("stopButton");
const sendButton = document.getElementById("sendButton");
const textInput = document.getElementById("textInput");

const reply = document.getElementById("reply");
const heard = document.getElementById("heard");
const statusText = document.getElementById("status");
const voiceHint = document.getElementById("voiceHint");

document.getElementById("year").textContent =
  new Date().getFullYear();

// Loading animation
window.addEventListener("load", () => {
  setTimeout(() => {
    loader.classList.add("hidden");
  }, 1200);
});

// Speech synthesis
function speak(message) {
  if (!("speechSynthesis" in window)) {
    voiceHint.textContent = "Speech output is not supported in this browser.";
    return;
  }

  window.speechSynthesis.cancel();

  const speech = new SpeechSynthesisUtterance(message);
  speech.lang = "en-IN";
  speech.rate = 0.88;
  speech.pitch = 0.75;
  speech.volume = 1;

  const voices = window.speechSynthesis.getVoices();
  const preferredVoice = voices.find(v =>
    /en-IN/i.test(v.lang)
  ) || voices.find(v =>
    /en-US|en-GB/i.test(v.lang)
  );

  if (preferredVoice) {
    speech.voice = preferredVoice;
  }

  speech.onstart = () => {
    statusText.textContent = "CHINNU IS SPEAKING";
  };

  speech.onend = () => {
    statusText.textContent = "CHINNU IS READY";
  };

  window.speechSynthesis.speak(speech);
}

// AI demo responses
function getResponse(message) {
  const text = message.toLowerCase().trim();

  if (/hello|hi|hey|good morning|good evening/.test(text)) {
    return "Greetings, Sir. CHINNU systems are online. How may I assist you?";
  }

  if (text.includes("your name") || text.includes("who are you")) {
    return "I am CHINNU, your personal digital assistant, Sir.";
  }

  if (text.includes("how are you")) {
    return "All systems are operating smoothly, Sir. Ready to assist you.";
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

  if (text.includes("open youtube")) {
    window.open("https://www.youtube.com", "_blank");
    return "Opening YouTube, Sir.";
  }

  if (text.includes("open google")) {
    window.open("https://www.google.com", "_blank");
    return "Opening Google, Sir.";
  }

  if (text.includes("who made you") || text.includes("creator")) {
    return "I am the CHINNU assistant project, created for you, Sir.";
  }

  if (text.includes("help")) {
    return "Certainly, Sir. You can ask my demo about my name, time, date, or request to open Google and YouTube.";
  }

  return "I heard you, Sir. This is currently a basic voice demo. My full AI intelligence will be connected in a future development phase.";
}

// Process a message
function processMessage(message) {
  if (!message.trim()) return;

  heard.textContent = "You: " + message;
  const response = getResponse(message);

  reply.textContent = response;
  statusText.textContent = "CHINNU RESPONDING";

  speak(response);
}

// Text input
sendButton.addEventListener("click", () => {
  processMessage(textInput.value);
  textInput.value = "";
});

textInput.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    sendButton.click();
  }
});

// Speech recognition
const SpeechRecognition =
  window.SpeechRecognition ||
  window.webkitSpeechRecognition;

let recognition = null;
let listening = false;

if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.lang = "en-IN";
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    listening = true;
    micButton.classList.add("listening");
    statusText.textContent = "LISTENING...";
    voiceHint.textContent = "CHINNU is listening, Sir. Speak now.";
  };

  recognition.onresult = event => {
    const transcript =
      event.results[0][0].transcript;

    processMessage(transcript);
  };

  recognition.onerror = event => {
    voiceHint.textContent =
      "Microphone error: " + event.error +
      ". Check microphone permission and browser support.";
  };

  recognition.onend = () => {
    listening = false;
    micButton.classList.remove("listening");

    if (statusText.textContent === "LISTENING...") {
      statusText.textContent = "CHINNU IS READY";
    }
  };
} else {
  micButton.disabled = true;
  voiceHint.textContent =
    "Voice recognition is not supported here. Please use the text input or a supported browser.";
}

// Microphone button
micButton.addEventListener("click", () => {
  if (!recognition) {
    voiceHint.textContent =
      "Please try a browser that supports speech recognition.";
    return;
  }

  if (listening) {
    recognition.stop();
  } else {
    try {
      window.speechSynthesis.cancel();
      recognition.start();
    } catch (error) {
      voiceHint.textContent =
        "Could not start microphone. Try again.";
    }
  }
});

// Stop speech and recognition
stopButton.addEventListener("click", () => {
  if (recognition && listening) {
    recognition.stop();
  }

  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }

  statusText.textContent = "CHINNU IS READY";
  voiceHint.textContent = "Voice stopped, Sir.";
  micButton.classList.remove("listening");
});

// Initial greeting
setTimeout(() => {
  if (!sessionStorage.getItem("chinnuWelcomed")) {
    speak("Welcome, Sir. CHINNU systems are ready.");
    sessionStorage.setItem("chinnuWelcomed", "yes");
  }
}, 1800);
