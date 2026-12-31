const loader = document.getElementById("loader");
window.addEventListener("load", () => setTimeout(() => loader.classList.add("done"), 650));

document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
menuToggle.addEventListener("click", () => navMenu.classList.toggle("open"));
navMenu.querySelectorAll("a").forEach(link => link.addEventListener("click", () => navMenu.classList.remove("open")));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

const voiceMessage = document.getElementById("voiceMessage");
const heardText = document.getElementById("heardText");
const voiceStatus = document.getElementById("voiceStatus");
const micButton = document.getElementById("micButton");
const speakButton = document.getElementById("speakButton");
const voicePanel = document.querySelector(".voice-panel");

function speak(text) {
  if (!("speechSynthesis" in window)) {
    voiceMessage.textContent = "Sorry, Sir. Speech output is not supported by this browser.";
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-IN";
  utterance.rate = 0.88;
  utterance.pitch = 0.78;
  const voices = window.speechSynthesis.getVoices();
  const preferred = voices.find(v => /en-IN/i.test(v.lang)) || voices.find(v => /en/i.test(v.lang));
  if (preferred) utterance.voice = preferred;
  utterance.onstart = () => { voiceStatus.textContent = "SPEAKING"; };
  utterance.onend = () => { voiceStatus.textContent = "STANDBY"; };
  window.speechSynthesis.speak(utterance);
}

speakButton.addEventListener("click", () => speak("Greetings, Sir. I am CHINNU, your personal AI assistant. How may I help you today?"));

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (!SpeechRecognition) {
  micButton.addEventListener("click", () => {
    voiceMessage.textContent = "Voice recognition is not available in this browser. Please try Google Chrome.";
    voiceStatus.textContent = "NOT SUPPORTED";
  });
} else {
  const recognition = new SpeechRecognition();
  recognition.lang = "en-IN";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  micButton.addEventListener("click", () => {
    try {
      recognition.start();
      voiceStatus.textContent = "LISTENING";
      voicePanel.classList.add("listening");
      micButton.textContent = "Listening…";
    } catch (error) {
      voiceMessage.textContent = "Please wait a moment and try again, Sir.";
    }
  });

  recognition.onresult = event => {
    const spoken = event.results[0][0].transcript.trim();
    heardText.textContent = `You said: “${spoken}”`;
    const lower = spoken.toLowerCase();
    let reply;
    if (/\b(hello|hi|hey)\b/.test(lower)) reply = "Hello, Sir. CHINNU is online and ready.";
    else if (lower.includes("your name")) reply = "I am CHINNU, your personal AI assistant.";
    else if (lower.includes("time")) reply = `The current time on your device is ${new Date().toLocaleTimeString("en-IN", {hour:"numeric",minute:"2-digit"})}, Sir.`;
    else if (lower.includes("date")) reply = `Today is ${new Date().toLocaleDateString("en-IN", {weekday:"long",day:"numeric",month:"long",year:"numeric"})}, Sir.`;
    else if (lower.includes("how are you")) reply = "All systems are functioning normally, Sir. Thank you for asking.";
    else if (lower.includes("thank")) reply = "Always happy to assist you, Sir.";
    else reply = `I heard you say: ${spoken}. This is a demo interface, Sir. Full AI responses will be connected in a future version.`;
    voiceMessage.textContent = reply;
    speak(reply);
  };
  recognition.onerror = event => {
    voiceStatus.textContent = "STANDBY";
    voiceMessage.textContent = event.error === "not-allowed"
      ? "Microphone permission was blocked. Allow microphone access in your browser settings, Sir."
      : "I could not hear that clearly, Sir. Please try again.";
  };
  recognition.onend = () => {
    voiceStatus.textContent = "STANDBY";
    voicePanel.classList.remove("listening");
    micButton.textContent = "🎙 Start speaking";
  };
}