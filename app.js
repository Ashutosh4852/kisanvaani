const micBtn = document.getElementById("micBtn");
const micLabel = document.getElementById("micLabel");
const statusBadge = document.getElementById("statusBadge");
const userTranscript = document.getElementById("userTranscript");
const aiResponseText = document.getElementById("aiResponseText");
const replayBtn = document.getElementById("replayBtn");
const langSelect = document.getElementById("langSelect");

const cardCategory = document.getElementById("cardCategory");
const cardLocation = document.getElementById("cardLocation");
const cardTitle = document.getElementById("cardTitle");
const cardBody = document.getElementById("cardBody");

let lastSpokenMessage = aiResponseText.textContent;
let isListening = false;

// Structured Agricultural & Mandi Knowledge Base (Supports Hindi, Hinglish, Marathi & Dialects)
const MANDI_DATA = {
  gehu: {
    cropName: "Gehu (Wheat)",
    mandi: "Indore Mandi",
    min: "₹2,480",
    max: "₹2,620",
    change: "+₹45 kal se",
    nearby: "Ujjain Mandi: ₹2,560/quintal",
    speech: "Aaj Indore mandi mein gehu ka bhav 2,480 se 2,620 rupaye prati quintal chal raha hai. Kal ke mukable rate mein 45 rupaye ki tezi hai. Kya aap aas-paas ki kisi aur mandi ka bhav jaanna chahte hain?"
  },
  soyabean: {
    cropName: "Soyabean",
    mandi: "Sehore Mandi",
    min: "₹4,650",
    max: "₹4,820",
    change: "+₹80 kal se",
    nearby: "Dewas Mandi: ₹4,790/quintal",
    speech: "Aaj Sehore mandi mein soyabean ka bhav 4,650 se 4,820 rupaye prati quintal chal raha hai. Kal ke mukable 80 rupaye ki badhat hai. Nami 12 pratishat se kam hone par sabse achha rate mil raha hai."
  },
  pyaaz: {
    cropName: "Pyaaz (Onion)",
    mandi: "Lasalgaon / Indore Mandi",
    min: "₹1,850",
    max: "₹2,150",
    change: "-₹30 kal se",
    nearby: "Nashik Mandi: ₹2,100/quintal",
    speech: "Aaj mandi mein pyaaz ka bhav 1,850 se 2,150 rupaye prati quintal hai. Aawak badhne se kal ke mukable 30 rupaye ki mamuli girawat hai."
  },
  tamatar: {
    cropName: "Tamatar (Tomato)",
    mandi: "Bhopal / Kolar Mandi",
    min: "₹1,400",
    max: "₹1,750",
    change: "+₹110 kal se",
    nearby: "Indore Mandi: ₹1,680/quintal",
    speech: "Aaj tamatar ka mandi bhav 1,400 se 1,750 rupaye prati quintal chal raha hai. Maang badhne se rate mein 110 rupaye ki tezi aayi hai."
  },
  chana: {
    cropName: "Chana (Chickpea)",
    mandi: "Vidisha Mandi",
    min: "₹5,850",
    max: "₹6,120",
    change: "+₹60 kal se",
    nearby: "Sagar Mandi: ₹6,050/quintal",
    speech: "Aaj Vidisha mandi mein chana ka bhav 5,850 se 6,120 rupaye prati quintal chal raha hai. Mandi mein kharidari majboot hai."
  }
};

function speakText(text) {
  lastSpokenMessage = text;
  if (!("speechSynthesis" in window)) return;

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  const selectedLang = langSelect.value;
  utterance.lang = selectedLang;
  utterance.rate = 0.96;
  utterance.pitch = 1.0;

  const voices = window.speechSynthesis.getVoices();
  const preferredVoice = voices.find(v => v.lang.includes("hi") || v.lang.includes("IN"));
  if (preferredVoice) utterance.voice = preferredVoice;

  utterance.onstart = () => {
    statusBadge.textContent = "🔊 KisanVaani bol raha hai...";
    statusBadge.className = "status-badge speaking";
  };

  utterance.onend = () => {
    statusBadge.textContent = "Taiyaar • Agla sawal poochne ke liye mic dabayein";
    statusBadge.className = "status-badge";
  };

  window.speechSynthesis.speak(utterance);
}

function processFarmerQuery(rawQuery) {
  const query = rawQuery.toLowerCase().trim();
  userTranscript.textContent = `"${rawQuery}"`;
  userTranscript.classList.remove("placeholder-text");

  // 1. Crop Disease / Fasal Bimari Intent
  if (
    query.includes("peele") ||
    query.includes("yellow") ||
    query.includes("bimari") ||
    query.includes("keeda") ||
    query.includes("dawai") ||
    query.includes("patte") ||
    query.includes("rog")
  ) {
    const reply =
      "Patte peele padna nitrogen ki kami ya fungal leaf spot ho sakta hai. Subah ke samay 2 gram Mancozeb prati liter paani mein milakar chhidkav karein aur khet mein paani jama na hone dein. Kya patton par kaale dhabbe bhi dikh rahe hain?";
    aiResponseText.textContent = reply;
    cardCategory.textContent = "🍃 FASAL SURAKSHA & ROG NIVARAN";
    cardLocation.textContent = "Krishi Vigyan Kendra Advisory";
    cardTitle.textContent = "Upchar: Patte Peele Padna (Leaf Yellowing)";
    cardBody.innerHTML = `
      <div class="advisory-box">
        <strong>🔍 Sambhavit Kaaran:</strong> Nitrogen ki kami ya Fungal Leaf Spot<br/>
        <strong>💊 Turant Upay:</strong> Mancozeb 75% WP (2 gram / liter paani) ka chhidkav karein.<br/>
        <strong>⚠️ Savdhani:</strong> Tej dhoop mein chhidkav na karein; subah ya shaam ko karein.
      </div>
    `;
    speakText(reply);
    return;
  }

  // 2. Weather / Mausam Intent
  if (
    query.includes("mausam") ||
    query.includes("barish") ||
    query.includes("weather") ||
    query.includes("barsat") ||
    query.includes("thand") ||
    query.includes("garmi")
  ) {
    const reply =
      "Agle 48 ghanton mein aasman mein halke baadal rahenge aur shaam ko halki boondabandi ki sambhavna hai. Taapman 26 degree ke aas-paas rahega. Kati hui fasal ko dhak kar rakhein aur aaj sinchai taal dein.";
    aiResponseText.textContent = reply;
    cardCategory.textContent = "🌦️ HYPERLOCAL MAUSAM ALERT";
    cardLocation.textContent = "IMD Gramin Mausam Sewa";
    cardTitle.textContent = "Agle 48 Ghante Ka Mausam Purvanuman";
    cardBody.innerHTML = `
      <div class="rate-grid">
        <div class="rate-item">
          <span class="crop">🌡️ Taapman</span>
          <span class="price">18°C – 26°C</span>
          <span class="trend up">Samanya</span>
        </div>
        <div class="rate-item">
          <span class="crop">🌧️ Barish Sambhavna</span>
          <span class="price">45% (Halki)</span>
          <span class="trend down">Sinchai Rokein</span>
        </div>
      </div>
    `;
    speakText(reply);
    return;
  }

  // 3. Government Scheme / PM-KISAN Intent
  if (
    query.includes("yojana") ||
    query.includes("kisan") ||
    query.includes("kist") ||
    query.includes("paisa") ||
    query.includes("subsidy") ||
    query.includes("bima")
  ) {
    const reply =
      "PM-KISAN Samman Nidhi ke tahat patra kisanon ke khate mein 2,000 rupaye ki agli kist DBT ke madhyam se bheji ja rahi hai. Kripya apna e-KYC aur bank Aadhaar seeding gram panchayat ya CSC kendra par check kar lein.";
    aiResponseText.textContent = reply;
    cardCategory.textContent = "🏛️ SARKARI YOJANA & SUBSIDY";
    cardLocation.textContent = "DBT Bharat Portal";
    cardTitle.textContent = "PM-KISAN Samman Nidhi & Fasal Bima";
    cardBody.innerHTML = `
      <div class="advisory-box">
        <strong>💰 Labh Rashi:</strong> ₹2,000 prati kist (₹6,000 varshik)<br/>
        <strong>✅ Zaroori Shart:</strong> Aadhaar Bank Seeding aur e-KYC poora hona anivarya hai.<br/>
        <strong>📞 Helpline:</strong> Kisan Call Center 1800-180-1551 (Nishulk)
      </div>
    `;
    speakText(reply);
    return;
  }

  // 4. Mandi Rates Intent (Specific Crop Detection)
  let matchedCrop = null;
  if (query.includes("gehu") || query.includes("wheat") || query.includes("gehun")) matchedCrop = MANDI_DATA.gehu;
  else if (query.includes("soya") || query.includes("soyabean")) matchedCrop = MANDI_DATA.soyabean;
  else if (query.includes("pyaaz") || query.includes("pyaj") || query.includes("onion")) matchedCrop = MANDI_DATA.pyaaz;
  else if (query.includes("tamatar") || query.includes("tomato")) matchedCrop = MANDI_DATA.tamatar;
  else if (query.includes("chana") || query.includes("gram")) matchedCrop = MANDI_DATA.chana;

  if (matchedCrop) {
    aiResponseText.textContent = matchedCrop.speech;
    cardCategory.textContent = "📊 LIVE AGMARKNET MANDI BHAV";
    cardLocation.textContent = matchedCrop.mandi;
    cardTitle.textContent = `${matchedCrop.cropName} – Aaj Ka Mandi Rate`;
    cardBody.innerHTML = `
      <div class="rate-grid">
        <div class="rate-item">
          <span class="crop">${matchedCrop.mandi}</span>
          <span class="price">${matchedCrop.min} – ${matchedCrop.max}</span>
          <span class="trend up">▲ ${matchedCrop.change}</span>
        </div>
        <div class="rate-item">
          <span class="crop">📍 Nazdiki Mandi Tulna</span>
          <span class="price">${matchedCrop.nearby}</span>
          <span class="trend up">Behtar Vikalp</span>
        </div>
      </div>
    `;
    speakText(matchedCrop.speech);
    return;
  }

  // 5. Fallback / Clarification (Graceful Noise & Dialect Handling)
  const fallbackReply =
    "Maaf kijiye, hawa ya shor ki wajah se aapki baat poori tarah samajh nahi aayi. Aap gehu, soyabean, pyaaz ke mandi bhav, mausam, ya fasal ki bimari ke baare mein pooch sakte hain.";
  aiResponseText.textContent = fallbackReply;
  speakText(fallbackReply);
}

// Setup Web Speech API Recognition
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;

if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.interimResults = true;

  recognition.onstart = () => {
    isListening = true;
    micBtn.classList.add("active");
    micLabel.textContent = "Sun raha hoon...";
    statusBadge.textContent = "🎙️ Boliye... KisanVaani sun raha hai";
    statusBadge.className = "status-badge listening";
  };

  recognition.onresult = (event) => {
    let transcript = "";
    for (let i = event.resultIndex; i < event.results.length; i++) {
      transcript += event.results[i][0].transcript;
    }
    userTranscript.textContent = `"${transcript}"`;
    userTranscript.classList.remove("placeholder-text");

    if (event.results[event.results.length - 1].isFinal) {
      processFarmerQuery(transcript);
    }
  };

  recognition.onerror = (event) => {
    isListening = false;
    micBtn.classList.remove("active");
    micLabel.textContent = "Bolne ke liye dabayein";
    statusBadge.textContent = "⚠️ Mic access nahi mila – neeche sample button dabayein";
    statusBadge.className = "status-badge";
  };

  recognition.onend = () => {
    isListening = false;
    micBtn.classList.remove("active");
    micLabel.textContent = "Bolne ke liye dabayein";
  };
}

micBtn.addEventListener("click", () => {
  if (!recognition) {
    const msg = "Aapke browser mein direct mic support uplabdh nahi hai. Kripya neeche diye gaye sample voice buttons par tap karein.";
    aiResponseText.textContent = msg;
    speakText(msg);
    return;
  }

  if (isListening) {
    recognition.stop();
  } else {
    window.speechSynthesis.cancel();
    recognition.lang = langSelect.value;
    recognition.start();
  }
});

replayBtn.addEventListener("click", () => {
  speakText(lastSpokenMessage);
});

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    const sampleQuery = chip.getAttribute("data-query");
    processFarmerQuery(sampleQuery);
  });
});

// Preload voices
if ("speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices();
  };
}
