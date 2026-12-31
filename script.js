
// ======================================
// CHINNU AI - CENTRAL VOICE CORE
// Personal assistant | Calls user Sir
// ======================================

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


// ======================================
// CHINNU AI - TELUGU CINEMA KNOWLEDGE BASE
// ======================================

const cinemaKnowledge = {

  chiranjeevi: {
    name: "Chiranjeevi",
    title: "Megastar",
    birth: "22 August 1955",
    profession: "Actor, producer and philanthropist",
    debut: "Pranam Khareedu, released in 1978",
    awards: [
      "Padma Bhushan - 2006",
      "Indian Film Personality of the Year - 2022",
      "Padma Vibhushan - 2024"
    ],
    famousMovies: [
      "Khaidi",
      "Pasivadi Pranam",
      "Swayamkrushi",
      "Rudraveena",
      "Yamudiki Mogudu",
      "Jagadeka Veerudu Athiloka Sundari",
      "Gang Leader",
      "Gharana Mogudu",
      "Muta Mesthri",
      "Indra",
      "Tagore",
      "Shankar Dada MBBS",
      "Khaidi No. 150",
      "Sye Raa Narasimha Reddy",
      "Waltair Veerayya"
    ],
    family:
      "His brothers include actor Pawan Kalyan and actor-producer Nagendra Babu. His son is actor Ram Charan.",
    achievements:
      "He is celebrated for his acting, dance, comedy and action performances. He established the Chiranjeevi Charitable Trust in 1998."
  },

  pawan: {
    name: "Pawan Kalyan",
    title: "Power Star",
    birth: "2 September 1971",
    profession: "Actor, filmmaker and politician",
    debut: "Akkada Ammayi Ikkada Abbayi, released in 1996",
    awards: [
      "Filmfare Award South recognition for Gabbar Singh"
    ],
    famousMovies: [
      "Akkada Ammayi Ikkada Abbayi",
      "Tholi Prema",
      "Thammudu",
      "Badri",
      "Kushi",
      "Jalsa",
      "Gabbar Singh",
      "Attarintiki Daredi",
      "Gopala Gopala",
      "Katamarayudu",
      "Vakeel Saab",
      "Bheemla Nayak",
      "Bro",
      "Hari Hara Veera Mallu"
    ],
    family:
      "He is the younger brother of Megastar Chiranjeevi and actor-producer Nagendra Babu.",
    achievements:
      "He is known for his martial arts background, screen presence, action performances and work in public life.",
    politics:
      "He founded the Jana Sena Party in 2014 and serves as Deputy Chief Minister of Andhra Pradesh."
  },

  industry: {
    name: "Telugu Cinema",
    otherName: "Tollywood",
    headquarters: "Hyderabad, Telangana",
    history:
      "Telugu cinema began its sound-film era with Bhakta Prahlada in 1931.",
    famousFilms: [
      "Baahubali",
      "RRR",
      "Pushpa",
      "Magadheera",
      "Eega",
      "Arundhati",
      "Mahanati",
      "Pokiri",
      "Athadu",
      "Mayabazar"
    ],
    famousDirectors: [
      "S. S. Rajamouli",
      "Trivikram Srinivas",
      "Sukumar",
      "Koratala Siva",
      "Puri Jagannadh",
      "Boyapati Srinu",
      "Sandeep Reddy Vanga",
      "V. V. Vinayak",
      "K. Raghavendra Rao",
      "K. Viswanath"
    ],
    famousActors: [
      "N. T. Rama Rao",
      "Akkineni Nageswara Rao",
      "Chiranjeevi",
      "Pawan Kalyan",
      "Balakrishna",
      "Nagarjuna",
      "Venkatesh",
      "Mahesh Babu",
      "Prabhas",
      "Allu Arjun",
      "Jr NTR",
      "Ram Charan",
      "Nani",
      "Vijay Deverakonda"
    ],
    famousActresses: [
      "Savitri",
      "Anushka Shetty",
      "Samantha Ruth Prabhu",
      "Rashmika Mandanna",
      "Sai Pallavi",
      "Kajal Aggarwal",
      "Tamannaah Bhatia",
      "Keerthy Suresh",
      "Sreeleela"
    ],
    musicDirectors: [
      "Ilaiyaraaja",
      "M. M. Keeravani",
      "Devi Sri Prasad",
      "S. Thaman",
      "Anirudh Ravichander",
      "Mickey J. Meyer"
    ]
  }
};


// ======================================
// CINEMA QUESTION ANSWER ENGINE
// ======================================

function getResponse(input) {

  const text = input.toLowerCase().trim();

  const has = (...words) =>
    words.some(word => text.includes(word));

  const list = items => items.join(", ");

  // Chiranjeevi questions
  if (has("chiranjeevi", "megastar")) {

    const c = cinemaKnowledge.chiranjeevi;

    if (has("movie", "film", "filmography", "cinema")) {
      return `${c.name}, ${c.title}. Some famous films are: ${list(c.famousMovies)}.`;
    }

    if (has("award", "achievement")) {
      return `${c.name} received ${list(c.awards)}. ${c.achievements}`;
    }

    if (has("family", "brother", "son", "relation")) {
      return c.family;
    }

    if (has("debut", "first movie", "first film")) {
      return `${c.name}'s acting career began in 1978. His first released film was Pranam Khareedu.`;
    }

    if (has("age", "born", "birthday", "birth")) {
      return `${c.name} was born on ${c.birth}.`;
    }

    return `${c.name}, popularly known as ${c.title}, is a legendary Telugu actor. ${c.achievements} Some famous films include ${list(c.famousMovies)}.`;
  }

  // Pawan Kalyan questions
  if (has("pawan", "power star", "pawankalyan")) {

    const p = cinemaKnowledge.pawan;

    if (has("movie", "film", "filmography", "cinema")) {
      return `Some famous Pawan Kalyan films are: ${list(p.famousMovies)}.`;
    }

    if (has("award", "achievement")) {
      return `${p.achievements} ${list(p.awards)}.`;
    }

    if (has("family", "brother", "relation")) {
      return p.family;
    }

    if (has("politic", "party", "janasena", "minister")) {
      return p.politics;
    }

    if (has("debut", "first movie", "first film")) {
      return `${p.name}'s first released film was ${p.debut}.`;
    }

    if (has("age", "born", "birthday", "birth")) {
      return `${p.name} was born on ${p.birth}.`;
    }

    return `${p.name}, popularly known as ${p.title}, is a Telugu actor and public figure. ${p.achievements} ${p.politics}`;
  }

  // Telugu film industry
  if (has("tollywood", "telugu cinema", "film industry", "movie industry")) {

    const t = cinemaKnowledge.industry;

    if (has("director")) {
      return `Famous Telugu film directors include ${list(t.famousDirectors)}.`;
    }

    if (has("actress", "heroine")) {
      return `Popular Telugu actresses include ${list(t.famousActresses)}.`;
    }

    if (has("actor", "hero")) {
      return `Famous Telugu actors include ${list(t.famousActors)}.`;
    }

    if (has("music", "composer", "music director")) {
      return `Famous music directors include ${list(t.musicDirectors)}.`;
    }

    if (has("history", "started", "beginning")) {
      return t.history;
    }

    if (has("movie", "film", "blockbuster")) {
      return `Some famous Telugu films are ${list(t.famousFilms)}.`;
    }

    return `Tollywood is the Telugu film industry. Its major production hub is ${t.headquarters}. ${t.history}`;
  }

  // Shared family question
  if (has("relationship", "related", "real brothers")) {
    return "Chiranjeevi and Pawan Kalyan are brothers. Nagendra Babu is also their brother.";
  }

  return "Sir, I do not have that cinema information in my current knowledge base. Connect an AI knowledge service to answer a wider range of cinema questions.";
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
  "Greetings, Sir. I am CHINNU. Tap my central core to speak with me.";

setMode("", "READY FOR YOUR COMMAND, SIR");
