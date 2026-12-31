
// ==========================================
// CHINNU AI - CENTRAL VOICE CORE
// Bilingual Personal Assistant
// Telugu + English | Cinema Knowledge
// ==========================================

const assistant = document.querySelector(".assistant");
const coreButton = document.getElementById("coreButton");
const statusText = document.getElementById("status");
const reply = document.getElementById("reply");
const heard = document.getElementById("heard");
const hint = document.getElementById("hint");
const textInput = document.getElementById("textInput");
const sendButton = document.getElementById("sendButton");
const stopButton = document.getElementById("stopButton");
const languageSelect = document.getElementById("languageSelect");

document.getElementById("year").textContent =
  new Date().getFullYear();

const SpeechRecognition =
  window.SpeechRecognition ||
  window.webkitSpeechRecognition;

let recognition = null;
let isListening = false;
let selectedLanguage = languageSelect?.value || "en-IN";

// ==========================================
// LANGUAGE DETECTION
// ==========================================

function isTelugu(text) {
  return /[\u0C00-\u0C7F]/.test(text);
}

function getLanguage(text) {
  return isTelugu(text) ? "te-IN" : "en-IN";
}

// ==========================================
// ASSISTANT MODE
// ==========================================

function setMode(mode, message) {
  assistant.classList.remove(
    "listening",
    "thinking",
    "speaking"
  );

  if (mode) assistant.classList.add(mode);
  if (message) statusText.textContent = message;
}

// ==========================================
// VOICE OUTPUT
// ==========================================

function speak(message, language = "en-IN") {

  if (!("speechSynthesis" in window)) {
    setMode("", "CHINNU IS READY");
    hint.textContent =
      "Speech output is not supported in this browser.";
    return;
  }

  window.speechSynthesis.cancel();

  const utterance =
    new SpeechSynthesisUtterance(message);

  utterance.lang = language;
  utterance.rate = 0.88;
  utterance.pitch = 0.75;
  utterance.volume = 1;

  const voices = window.speechSynthesis.getVoices();

  const selectedVoice = voices.find(v =>
    v.lang.toLowerCase() === language.toLowerCase()
  ) || voices.find(v =>
    v.lang.toLowerCase().startsWith(
      language.split("-")[0].toLowerCase()
    )
  );

  if (selectedVoice) {
    utterance.voice = selectedVoice;
  }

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

// ==========================================
// TELUGU CINEMA KNOWLEDGE DATABASE
// ==========================================

const cinemaKnowledge = {

  chiranjeevi: {

    name: "Chiranjeevi",
    title: "Megastar",
    birth: "22 August 1955",
    profession: "Actor, producer and philanthropist",
    debut: "Pranam Khareedu (1978)",

    awards: [
      "Padma Bhushan (2006)",
      "Indian Film Personality of the Year (2022)",
      "Padma Vibhushan (2024)"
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
      "Chiranjeevi's brothers are Nagendra Babu and Pawan Kalyan. His son is actor Ram Charan.",

    achievements:
      "Chiranjeevi is celebrated for his acting, dance, comedy and action performances. He established the Chiranjeevi Charitable Trust in 1998."
  },

  pawan: {

    name: "Pawan Kalyan",
    title: "Power Star",
    birth: "2 September 1971",
    profession: "Actor, filmmaker and politician",
    debut: "Akkada Ammayi Ikkada Abbayi (1996)",

    awards: [
      "Filmfare Award for Best Actor - Telugu for Gabbar Singh (2013)"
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
      "Pawan Kalyan is the younger brother of Chiranjeevi and Nagendra Babu.",

    achievements:
      "Pawan Kalyan is known for his screen presence, action performances and martial arts background.",

    politics:
      "Pawan Kalyan founded the Jana Sena Party in 2014 and became Deputy Chief Minister of Andhra Pradesh in 2024."
  },

  industry: {

    name: "Telugu Cinema",
    otherName: "Tollywood",
    headquarters: "Hyderabad, Telangana",

    history:
      "Telugu cinema entered the sound-film era with Bhakta Prahlada in 1931.",

    famousFilms: [
      "Mayabazar",
      "Pokiri",
      "Magadheera",
      "Eega",
      "Baahubali",
      "RRR",
      "Pushpa",
      "Arundhati",
      "Mahanati",
      "Athadu"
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

// ==========================================
// QUESTION ANSWER ENGINE
// ==========================================

function getResponse(input) {

  const text = input.toLowerCase().trim();
  const telugu = isTelugu(input);

  const has = (...words) =>
    words.some(word => text.includes(word));

  const list = items => items.join(", ");

  // GREETINGS

  if (/^(hi|hello|hey|good morning|good evening)\b/i.test(text)
      || has("నమస్కారం", "హాయ్", "శుభోదయం")) {

    return telugu
      ? "నమస్కారం సర్! నేను చిన్ని. మీకు ఎలా సహాయం చేయగలను?"
      : "Greetings, Sir. CHINNU systems are online. How may I assist you?";
  }

  // ASSISTANT IDENTITY

  if (has("your name", "who are you", "నీ పేరు", "నువ్వు ఎవరు")) {

    return telugu
      ? "నేను చిన్ని, మీ వ్యక్తిగత డిజిటల్ అసిస్టెంట్ సర్."
      : "I am CHINNU, your personal digital assistant, Sir.";
  }

  // TIME

  if (has("time", "సమయం", "టైమ్")) {

    return telugu
      ? "ప్రస్తుత సమయం " +
        new Date().toLocaleTimeString("te-IN") + " సర్."
      : "The current time is " +
        new Date().toLocaleTimeString("en-IN") + ", Sir.";
  }

  // DATE

  if (has("date", "today", "తేదీ", "ఈరోజు")) {

    return telugu
      ? "ఈరోజు తేదీ " +
        new Date().toLocaleDateString("te-IN") + " సర్."
      : "Today's date is " +
        new Date().toLocaleDateString("en-IN", {
          day: "numeric",
          month: "long",
          year: "numeric"
        }) + ", Sir.";
  }

  // CHIRANJEEVI

  if (has("chiranjeevi", "megastar", "చిరంజీవి", "మెగాస్టార్")) {

    const c = cinemaKnowledge.chiranjeevi;

    if (has("movie", "movies", "film", "సినిమా", "సినిమాలు")) {
      return telugu
        ? `చిరంజీవి గారి ప్రసిద్ధ సినిమాలు: ${list(c.famousMovies)}.`
        : `Chiranjeevi's famous movies include: ${list(c.famousMovies)}.`;
    }

    if (has("award", "అవార్డు", "అవార్డులు")) {
      return telugu
        ? `చిరంజీవి గారు అందుకున్న అవార్డులు: ${list(c.awards)}.`
        : `Chiranjeevi's awards include: ${list(c.awards)}.`;
    }

    if (has("family", "brother", "son", "కుటుంబం", "అన్న", "తమ్ముడు", "కొడుకు")) {
      return telugu
        ? "చిరంజీవి గారి సోదరులు నాగేంద్రబాబు, పవన్ కళ్యాణ్. ఆయన కుమారుడు రామ్ చరణ్."
        : c.family;
    }

    if (has("birth", "birthday", "born", "పుట్టినరోజు", "ఎప్పుడు పుట్టారు")) {
      return telugu
        ? `చిరంజీవి గారు ${c.birth} తేదీన జన్మించారు.`
        : `Chiranjeevi was born on ${c.birth}.`;
    }

    if (has("debut", "first movie", "మొదటి సినిమా", "తొలి సినిమా")) {
      return telugu
        ? "చిరంజీవి గారి తొలి విడుదలైన సినిమా ప్రాణం ఖరీదు. ఇది 1978లో విడుదలైంది."
        : `His debut film was ${c.debut}.`;
    }

    return telugu
      ? `మెగాస్టార్ చిరంజీవి గారు ప్రముఖ తెలుగు నటుడు. ${c.achievements}`
      : `${c.name}, popularly known as ${c.title}, is a legendary Telugu actor. ${c.achievements}`;
  }

  // PAWAN KALYAN

  if (has("pawan", "power star", "pawankalyan", "పవన్", "పవన్ కళ్యాణ్", "పవర్ స్టార్")) {

    const p = cinemaKnowledge.pawan;

    if (has("movie", "movies", "film", "సినిమా", "సినిమాలు")) {
      return telugu
        ? `పవన్ కళ్యాణ్ గారి ప్రసిద్ధ సినిమాలు: ${list(p.famousMovies)}.`
        : `Pawan Kalyan's famous movies include: ${list(p.famousMovies)}.`;
    }

    if (has("politic", "party", "janasena", "రాజకీయాలు", "జనసేన", "మంత్రి")) {
      return telugu
        ? "పవన్ కళ్యాణ్ గారు 2014లో జనసేన పార్టీని స్థాపించారు. ఆయన 2024లో ఆంధ్రప్రదేశ్ ఉప ముఖ్యమంత్రిగా బాధ్యతలు చేపట్టారు."
        : p.politics;
    }

    if (has("family", "brother", "కుటుంబం", "అన్న", "సోదరుడు")) {
      return telugu
        ? "పవన్ కళ్యాణ్ గారు చిరంజీవి మరియు నాగేంద్రబాబుల తమ్ముడు."
        : p.family;
    }

    if (has("award", "అవార్డు", "అవార్డులు")) {
      return telugu
        ? `పవన్ కళ్యాణ్ గారు అందుకున్న అవార్డు: ${list(p.awards)}.`
        : `Pawan Kalyan's award: ${list(p.awards)}.`;
    }

    if (has("birth", "birthday", "born", "పుట్టినరోజు")) {
      return telugu
        ? `పవన్ కళ్యాణ్ గారు ${p.birth} తేదీన జన్మించారు.`
        : `Pawan Kalyan was born on ${p.birth}.`;
    }

    if (has("debut", "first movie", "మొదటి సినిమా", "తొలి సినిమా")) {
      return telugu
        ? "పవన్ కళ్యాణ్ గారి తొలి సినిమా అక్కడ అమ్మాయి ఇక్కడ అబ్బాయి. ఇది 1996లో విడుదలైంది."
        : `His debut film was ${p.debut}.`;
    }

    return telugu
      ? `పవర్ స్టార్ పవన్ కళ్యాణ్ గారు ప్రముఖ నటుడు మరియు రాజకీయ నాయకుడు. ${p.achievements}`
      : `${p.name}, popularly known as ${p.title}, is a Telugu actor and politician. ${p.achievements}`;
  }

  // TELUGU CINEMA

  if (has("tollywood", "telugu cinema", "film industry", "movie industry", "టాలీవుడ్", "తెలుగు సినిమా", "సినిమా ఇండస్ట్రీ")) {

    const t = cinemaKnowledge.industry;

    if (has("director", "దర్శకుడు", "దర్శకులు")) {
      return telugu
        ? `ప్రముఖ తెలుగు దర్శకులు: ${list(t.famousDirectors)}.`
        : `Famous Telugu directors: ${list(t.famousDirectors)}.`;
    }

    if (has("actress", "heroine", "హీరోయిన్లు", "నటీమణులు")) {
      return telugu
        ? `ప్రముఖ తెలుగు నటీమణులు: ${list(t.famousActresses)}.`
        : `Popular Telugu actresses: ${list(t.famousActresses)}.`;
    }

    if (has("actor", "hero", "నటులు", "హీరోలు")) {
      return telugu
        ? `ప్రముఖ తెలుగు నటులు: ${list(t.famousActors)}.`
        : `Famous Telugu actors: ${list(t.famousActors)}.`;
    }

    if (has("music", "composer", "సంగీతం", "మ్యూజిక్")) {
      return telugu
        ? `ప్రముఖ సంగీత దర్శకులు: ${list(t.musicDirectors)}.`
        : `Famous music directors: ${list(t.musicDirectors)}.`;
    }

    if (has("history", "started", "చరిత్ర", "ఎప్పుడు ప్రారంభం")) {
      return telugu
        ? "తెలుగు సినిమా చరిత్రలో 1931లో భక్త ప్రహ్లాద తొలి తెలుగు టాకీ చిత్రంగా నిలిచింది."
        : t.history;
    }

    if (has("movie", "movies", "film", "సినిమాలు", "సినిమా")) {
      return telugu
        ? `ప్రముఖ తెలుగు సినిమాలు: ${list(t.famousFilms)}.`
        : `Famous Telugu films: ${list(t.famousFilms)}.`;
    }

    return telugu
      ? "టాలీవుడ్ అనేది తెలుగు సినిమా పరిశ్రమ. హైదరాబాద్ దీని ప్రధాన కేంద్రం."
      : `Tollywood is the Telugu film industry. Its major production hub is ${t.headquarters}.`;
  }

  // FAMILY RELATIONSHIP

  if (has("relationship", "real brothers", "సోదరులు", "అన్నదమ్ములు")) {
    return telugu
      ? "చిరంజీవి, నాగేంద్రబాబు, పవన్ కళ్యాణ్ ముగ్గురూ సోదరులు."
      : "Chiranjeevi, Nagendra Babu and Pawan Kalyan are brothers.";
  }

  // THANKS

  if (has("thank", "ధన్యవాదాలు", "థాంక్స్")) {
    return telugu
      ? "మీకు స్వాగతం సర్. మీ సేవలో ఎల్లప్పుడూ ఉంటాను."
      : "You're welcome, Sir. Always at your service.";
  }

  // CREATOR

  if (has("who made you", "creator", "నిన్ను ఎవరు తయారు చేశారు")) {
    return telugu
      ? "నేను మీ CHINNU AI అసిస్టెంట్ ప్రాజెక్ట్ సర్."
      : "I am the CHINNU assistant project, created for you, Sir.";
  }

  // GOOGLE

  if (has("open google", "గూగుల్ తెరువు")) {
    window.open("https://www.google.com/", "_blank", "noopener");
    return telugu ? "గూగుల్ తెరుస్తున్నాను సర్." : "Opening Google, Sir.";
  }

  // YOUTUBE

  if (has("open youtube", "యూట్యూబ్ తెరువు")) {
    window.open("https://www.youtube.com/", "_blank", "noopener");
    return telugu ? "యూట్యూబ్ తెరుస్తున్నాను సర్." : "Opening YouTube, Sir.";
  }

  // HELP

  if (has("help", "సహాయం")) {
    return telugu
      ? "సర్, చిరంజీవి, పవన్ కళ్యాణ్, తెలుగు సినిమా, నటులు, దర్శకులు మరియు సినిమాల గురించి అడగండి."
      : "Certainly, Sir. Ask me about Chiranjeevi, Pawan Kalyan, Telugu cinema, actors, directors and movies.";
  }

  // DEFAULT RESPONSE

  return telugu
    ? "క్షమించండి సర్. ఈ సమాచారం నా ప్రస్తుత డేటాబేస్‌లో లేదు. మరిన్ని సమాధానాల కోసం AI సేవను కనెక్ట్ చేయాలి."
    : "Sorry Sir. I don't have that information in my current database. Connect an AI service for more intelligent answers.";
}

// ==========================================
// PROCESS USER MESSAGE
// ==========================================

function processMessage(message) {

  if (!message || !message.trim()) return;

  const cleanMessage = message.trim();

  heard.textContent = "YOU: " + cleanMessage;

  setMode("thinking", "PROCESSING YOUR COMMAND");

  const response = getResponse(cleanMessage);

  reply.textContent = response;

  const responseLanguage = getLanguage(response);

  setTimeout(() => {
    speak(response, responseLanguage);
  }, 350);
}

// ==========================================
// START VOICE RECOGNITION
// ==========================================

function startListening() {

  if (!recognition) {
    hint.textContent =
      "Voice recognition is unavailable. Use the text box.";
    return;
  }

  if (isListening) {
    recognition.stop();
    return;
  }

  window.speechSynthesis?.cancel();

  try {
    recognition.lang = selectedLanguage;
    recognition.start();
  } catch (error) {
    hint.textContent =
      "Could not start microphone. Try again.";
  }
}

// ==========================================
// SPEECH RECOGNITION SETUP
// ==========================================

if (SpeechRecognition) {

  recognition = new SpeechRecognition();

  recognition.lang = selectedLanguage;
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    isListening = true;
    setMode("listening", "LISTENING TO SIR...");
    hint.textContent =
      selectedLanguage === "te-IN"
        ? "నేను వింటున్నాను సర్. మాట్లాడండి."
        : "I am listening. Speak now, Sir.";
  };

  recognition.onresult = (event) => {

    const transcript =
      event.results[0][0].transcript;

    processMessage(transcript);
  };

  recognition.onerror = (event) => {
    hint.textContent =
      "Microphone issue: " + event.error +
      ". Check microphone permission.";
  };

  recognition.onend = () => {

    isListening = false;

    if (assistant.classList.contains("listening")) {
      setMode("", "READY FOR YOUR COMMAND, SIR");
    }
  };

} else {

  hint.textContent =
    "This browser does not support voice recognition. Text chat is available.";
}

// ==========================================
// LANGUAGE SELECTOR
// ==========================================

if (languageSelect) {

  languageSelect.addEventListener("change", () => {

    selectedLanguage = languageSelect.value;

    if (recognition && isListening) {
      recognition.stop();
    }

    hint.textContent =
      selectedLanguage === "te-IN"
        ? "తెలుగు వాయిస్ ఎంపిక చేయబడింది."
        : "English voice selected.";
  });
}

// ==========================================
// BUTTON EVENTS
// ==========================================

coreButton.addEventListener("click", startListening);

// SEND TEXT COMMAND

sendButton.addEventListener("click", () => {

  processMessage(textInput.value);

  textInput.value = "";
});

textInput.addEventListener("keydown", event => {

  if (event.key === "Enter") {
    sendButton.click();
  }
});

// STOP VOICE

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

// ==========================================
// INITIAL GREETING
// ==========================================

reply.textContent =
  "Greetings, Sir. I am CHINNU. Tap my central core to speak with me.";

setMode("", "READY FOR YOUR COMMAND, SIR");
