
// ==========================================
// AGRISMART AI - COMPLETE FRONTEND JAVASCRIPT
// ==========================================

const API_BASE_URL = "http://127.0.0.1:8000";


// ==========================================
// NAVIGATION
// ==========================================

const navItems = document.querySelectorAll(".nav-item");

navItems.forEach(item => {
  item.addEventListener("click", () => {
    navItems.forEach(nav => nav.classList.remove("active"));
    item.classList.add("active");
    document.querySelector(".sidebar")?.classList.remove("open");
  });
});


// ==========================================
// MOBILE MENU
// ==========================================

document.getElementById("menuBtn")?.addEventListener("click", () => {
  document.getElementById("sidebar")?.classList.toggle("open");
});


// ==========================================
// SEARCH
// ==========================================

const search = document.getElementById("searchInput");

search?.addEventListener("keydown", event => {
  if (event.key !== "Enter") return;

  const query = search.value.toLowerCase().trim();
  if (!query) return;

  const sections = [...document.querySelectorAll(".demo-section")];

  const match = sections.find(section =>
    section.innerText.toLowerCase().includes(query)
  );

  if (match) {
    match.scrollIntoView({ behavior: "smooth" });
  } else if (query.includes("dashboard")) {
    document.getElementById("dashboard")?.scrollIntoView({
      behavior: "smooth"
    });
  }
});


// ==========================================
// AI AGRICULTURE ASSISTANT - REAL GEMINI AI
// ==========================================

const chat = document.getElementById("chat");
const chatInput = document.getElementById("chatInput");
const sendBtn = document.getElementById("sendBtn");

async function sendMessage() {
  const message = chatInput?.value.trim();

  if (!message || !chat || !chatInput) return;

  if (sendBtn) sendBtn.disabled = true;

  // Display user message
  const userMessage = document.createElement("div");
  userMessage.className = "msg user";
  userMessage.textContent = message;
  chat.appendChild(userMessage);

  chatInput.value = "";

  // Display loading message
  const botMessage = document.createElement("div");
  botMessage.className = "msg bot";
  botMessage.textContent = "🌱 AgriSmart AI is thinking...";
  chat.appendChild(botMessage);

  chat.scrollTop = chat.scrollHeight;

  try {
    const response = await fetch(`${API_BASE_URL}/api/chat/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: message
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.detail || `AI request failed (${response.status})`
      );
    }

    botMessage.textContent =
      data.reply || "Sorry, no response was received.";

  } catch (error) {
    console.error("AI Chat Error:", error);

    botMessage.textContent =
      "Sorry! AI assistant is temporarily unavailable. Please try again.";

  } finally {
    if (sendBtn) sendBtn.disabled = false;
    chat.scrollTop = chat.scrollHeight;
  }
}

sendBtn?.addEventListener("click", sendMessage);

chatInput?.addEventListener("keydown", event => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    sendMessage();
  }
});


// ==========================================
// CROP + DISEASE INFORMATION DATABASE
// ==========================================


// ------------------------------------------
// MULTILINGUAL VOICE OUTPUT - READ AI ANSWER
// ------------------------------------------

if ("speechSynthesis" in window && speakBtn) {

  function getBestVoice(language) {

    const voices = window.speechSynthesis.getVoices();

    const selectedLanguage = language.toLowerCase();
    const baseLanguage = selectedLanguage.split("-")[0];

    // First priority: exact language match
    let voice = voices.find(v =>
      v.lang.toLowerCase() === selectedLanguage
    );

    // Second priority: match base language
    if (!voice) {
      voice = voices.find(v =>
        v.lang.toLowerCase().split("-")[0] === baseLanguage
      );
    }

    return voice || null;
  }

  speakBtn.addEventListener("click", () => {

    const botMessages = chat?.querySelectorAll(".msg.bot");

    if (!botMessages || botMessages.length === 0) {
      if (voiceStatus) {
        voiceStatus.textContent = "No AI answer is available yet.";
      }
      return;
    }

    const latestAnswer =
      botMessages[botMessages.length - 1].textContent.trim();

    if (
      !latestAnswer ||
      latestAnswer.toLowerCase().includes("is thinking...")
    ) {
      if (voiceStatus) {
        voiceStatus.textContent = "Please wait for the AI answer.";
      }
      return;
    }

    // Get selected language from dropdown
    const selectedLanguage = voiceLanguage?.value || "en-US";

    // Stop previous speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(latestAnswer);

    utterance.lang = selectedLanguage;
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;

    // Find best available voice
    const selectedVoice = getBestVoice(selectedLanguage);

    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    utterance.onstart = () => {
      if (voiceStatus) {
        voiceStatus.textContent =
          "🔊 Playing AI answer in " + selectedLanguage;
      }
    };

    utterance.onend = () => {
      if (voiceStatus) {
        voiceStatus.textContent = "✅ Finished speaking.";
      }
    };

    utterance.onerror = event => {
      console.error("Speech output error:", event.error);

      if (voiceStatus) {
        voiceStatus.textContent =
          "Voice playback failed. Try another language or voice.";
      }
    };

    window.speechSynthesis.speak(utterance);
  });

  // Load browser voices
  window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices();
  };

} else if (speakBtn) {

  speakBtn.disabled = true;

  if (voiceStatus) {
    voiceStatus.textContent =
      "Speech output is not supported in this browser.";
  }
}

// ------------------------------------------
// STOP VOICE OUTPUT
// ------------------------------------------

stopSpeakBtn?.addEventListener("click", () => {

  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }

  if (voiceStatus) {
    voiceStatus.textContent = "⏹ Speech stopped.";
  }
});

const diseaseGuides = {
  "potato|early blight": {
    title: "Potato Early Blight",
    details: "Early blight of potato is commonly associated with Alternaria fungi. Confirm the symptoms before choosing treatment.",
    symptoms: [
      "Brown leaf spots with target-like concentric rings.",
      "Older, lower leaves are often affected first.",
      "Yellowing and drying around spots may occur."
    ],
    causes: [
      "Alternaria fungal pathogens.",
      "Infected crop debris and prolonged leaf wetness can contribute to disease."
    ],
    treatment: [
      "Inspect several leaves to confirm the symptoms.",
      "Remove severely affected leaves where practical.",
      "Ask a local agricultural expert about products registered for potato early blight."
    ],
    prevention: [
      "Avoid prolonged leaf wetness.",
      "Maintain plant spacing and airflow.",
      "Remove infected crop debris and rotate crops where practical."
    ]
  },

  "tomato|early blight": {
    title: "Tomato Early Blight",
    details: "Tomato early blight is associated with Alternaria fungi and commonly affects leaves, stems and sometimes fruit.",
    symptoms: [
      "Brown leaf spots with concentric rings.",
      "Older leaves may yellow and dry first.",
      "Dark lesions may also appear on stems or fruit."
    ],
    causes: [
      "Alternaria fungal pathogens.",
      "Infected debris, rain splash and prolonged leaf wetness may contribute."
    ],
    treatment: [
      "Check multiple leaves and confirm the disease.",
      "Remove badly affected leaves when practical.",
      "Use only locally registered tomato treatments recommended by an agricultural expert."
    ],
    prevention: [
      "Water near the soil rather than wetting foliage.",
      "Maintain good airflow.",
      "Remove infected debris and rotate crops where practical."
    ]
  },

  "potato|late blight": {
    title: "Potato Late Blight",
    details: "Potato late blight can spread rapidly in favorable conditions. A suspected outbreak needs prompt assessment.",
    symptoms: [
      "Irregular, water-soaked or dark leaf patches.",
      "Lesions may enlarge rapidly.",
      "White growth may appear near lesions in humid conditions."
    ],
    causes: [
      "Phytophthora infestans, a fungus-like pathogen.",
      "Cool, wet conditions can favor disease development."
    ],
    treatment: [
      "Seek prompt local agricultural advice if symptoms spread quickly.",
      "Handle and dispose of infected plant material according to local guidance.",
      "Use only registered treatments for potato late blight."
    ],
    prevention: [
      "Monitor plants frequently during wet weather.",
      "Use healthy planting material.",
      "Avoid prolonged leaf wetness where practical."
    ]
  },

  "tomato|late blight": {
    title: "Tomato Late Blight",
    details: "Tomato late blight is caused by Phytophthora infestans and can affect leaves, stems and fruit.",
    symptoms: [
      "Irregular dark or water-soaked leaf lesions.",
      "Lesions can enlarge quickly in damp weather.",
      "Stems or fruit may develop dark, firm lesions."
    ],
    causes: [
      "Phytophthora infestans.",
      "Wet conditions and infected plant material can contribute to outbreaks."
    ],
    treatment: [
      "Seek prompt agricultural advice if symptoms spread rapidly.",
      "Remove infected material according to local guidance.",
      "Use only registered products for tomato late blight."
    ],
    prevention: [
      "Improve airflow and avoid prolonged leaf wetness.",
      "Monitor plants frequently.",
      "Use healthy planting material."
    ]
  },

  "wheat|brown rust": {
    title: "Wheat Brown Rust",
    details: "Wheat brown rust is a fungal disease. Confirm the orange-brown pustules and check several leaves before deciding on treatment.",
    symptoms: [
      "Small orange-brown powdery pustules on leaf surfaces.",
      "Pustules may be scattered across the leaf.",
      "Severe infection can reduce green leaf area."
    ],
    causes: [
      "The wheat rust fungus Puccinia triticina.",
      "Susceptible varieties and favorable weather can encourage infection."
    ],
    treatment: [
      "Inspect several leaves and confirm the diagnosis.",
      "Ask an agricultural extension officer whether treatment is needed.",
      "Use only locally registered wheat products according to their labels."
    ],
    prevention: [
      "Grow locally recommended resistant varieties when available.",
      "Monitor crops regularly.",
      "Follow local advice on volunteer wheat and crop management."
    ]
  },

  "wheat|yellow rust": {
    title: "Wheat Yellow Rust",
    details: "Wheat yellow rust is a fungal disease that can reduce crop health. Confirm the characteristic yellow pustules.",
    symptoms: [
      "Yellow-orange pustules often arranged in stripes along leaves.",
      "Affected leaves can lose green tissue.",
      "Infection may spread under favorable weather."
    ],
    causes: [
      "The fungus Puccinia striiformis.",
      "Susceptible wheat and favorable temperatures can increase risk."
    ],
    treatment: [
      "Inspect multiple leaves and seek local crop advice.",
      "Use only registered products if treatment is recommended.",
      "Follow product label and safety instructions."
    ],
    prevention: [
      "Choose resistant varieties when available.",
      "Monitor crops frequently.",
      "Follow locally recommended wheat management practices."
    ]
  },

  "corn|common rust": {
    title: "Corn Common Rust",
    details: "Common rust of corn produces rust-colored pustules on leaves. Similar symptoms can occur with other diseases.",
    symptoms: [
      "Reddish-brown, elongated pustules on leaf surfaces.",
      "Pustules may occur on both sides of leaves.",
      "Severe infection can reduce healthy leaf area."
    ],
    causes: [
      "The fungus Puccinia sorghi.",
      "Susceptible plants and favorable environmental conditions increase risk."
    ],
    treatment: [
      "Inspect several leaves to confirm the disease.",
      "Consult a local agricultural expert about whether treatment is warranted.",
      "Use only products registered for corn and the identified disease."
    ],
    prevention: [
      "Grow resistant hybrids where available.",
      "Monitor plants regularly.",
      "Follow locally recommended crop and residue management."
    ]
  },

  "corn|gray leaf spot": {
    title: "Corn Gray Leaf Spot",
    details: "Gray leaf spot is a corn disease that commonly produces long, rectangular lesions bounded by leaf veins.",
    symptoms: [
      "Long, rectangular gray or tan leaf lesions.",
      "Lesions often follow the direction of leaf veins.",
      "Severe disease can cause leaves to dry prematurely."
    ],
    causes: [
      "The fungi Cercospora species, including Cercospora zeae-maydis.",
      "Infected residue and prolonged humidity can favor disease."
    ],
    treatment: [
      "Check whether lesions match the typical rectangular pattern.",
      "Ask an agricultural expert about locally appropriate management.",
      "Use only registered products if treatment is necessary."
    ],
    prevention: [
      "Choose tolerant hybrids when available.",
      "Manage crop residue according to local recommendations.",
      "Monitor fields regularly."
    ]
  },

  "rice|leaf blast": {
    title: "Rice Leaf Blast",
    details: "Rice blast is a fungal disease that can affect leaves and other parts of rice plants.",
    symptoms: [
      "Spindle-shaped leaf lesions with pale centers and darker borders.",
      "Lesions may enlarge and join together.",
      "Severe infection can damage leaves and reduce plant vigor."
    ],
    causes: [
      "The fungus Magnaporthe oryzae.",
      "Susceptible varieties and favorable humidity can increase risk."
    ],
    treatment: [
      "Check several leaves and confirm the characteristic lesions.",
      "Consult a local rice specialist about suitable management.",
      "Use only registered products according to their labels."
    ],
    prevention: [
      "Use healthy seed and recommended varieties.",
      "Monitor fields regularly.",
      "Follow local guidance on nitrogen and water management."
    ]
  },

  "rice|brown spot": {
    title: "Rice Brown Spot",
    details: "Rice brown spot is a fungal disease that can affect leaves and grains.",
    symptoms: [
      "Round or oval brown leaf spots.",
      "Spots may have gray or pale centers.",
      "Severe infection can affect plant vigor and grain quality."
    ],
    causes: [
      "The fungus Bipolaris oryzae.",
      "Seed infection and crop stress can contribute to disease."
    ],
    treatment: [
      "Confirm the symptoms and assess crop condition.",
      "Ask a local agricultural expert for crop-specific advice.",
      "Use only registered products when recommended."
    ],
    prevention: [
      "Use healthy seed.",
      "Maintain balanced crop nutrition based on local advice.",
      "Follow recommended field sanitation practices."
    ]
  }
};


// ==========================================
// DISEASE RESULT DISPLAY HELPERS
// ==========================================

function addResultHeading(container, text) {
  const heading = document.createElement("h4");
  heading.textContent = text;
  container.appendChild(heading);
}

function addResultParagraph(container, text) {
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  container.appendChild(paragraph);
}

function addResultList(container, title, items) {
  if (!Array.isArray(items) || items.length === 0) return;

  addResultHeading(container, title);

  const list = document.createElement("ul");

  items.forEach(text => {
    const item = document.createElement("li");
    item.textContent = text;
    list.appendChild(item);
  });

  container.appendChild(list);
}

function getDiseaseGuide(crop, diseaseName) {
  const normalizedCrop = String(crop || "")
    .toLowerCase()
    .replace(/[_-]/g, " ")
    .trim();

  const normalizedDisease = String(diseaseName || "")
    .toLowerCase()
    .replace(/[_-]/g, " ")
    .trim();

  if (!normalizedCrop || !normalizedDisease) return null;

  for (const [key, guide] of Object.entries(diseaseGuides)) {
    const [guideCrop, guideDisease] = key.split("|");

    if (
      normalizedCrop.includes(guideCrop) &&
      normalizedDisease.includes(guideDisease)
    ) {
      return guide;
    }
  }

  return null;
}

function renderDiseaseGuide(container, crop, disease) {
  addResultHeading(container, "📖 Disease Details");

  if (!crop || !disease) {
    addResultParagraph(
      container,
      "The AI prediction is uncertain. Crop-specific disease details are hidden until a crop and condition can be identified more clearly."
    );
    return;
  }

  const guide = getDiseaseGuide(crop, disease);

  if (!guide) {
    addResultParagraph(
      container,
      `The model predicted "${disease}" for ${crop}, but a verified guide for this exact crop and condition is not available yet. Do not assume the diagnosis is confirmed.`
    );

    addResultList(container, "🔍 What to Check", [
      "Inspect several leaves and compare their symptoms.",
      "Check whether symptoms are spreading.",
      "Ask a local agricultural expert to confirm the condition."
    ]);

    addResultList(container, "🩺 Safe Management", [
      "Avoid choosing a pesticide based on the AI result alone.",
      "Use only crop-appropriate, locally registered products if recommended by an expert."
    ]);

    return;
  }

  addResultParagraph(container, guide.details);
  addResultList(container, "🔍 Symptoms to Check", guide.symptoms);
  addResultList(container, "🦠 Possible Causes", guide.causes);
  addResultList(container, "🩺 Treatment and Management", guide.treatment);
  addResultList(container, "🛡️ Prevention Tips", guide.prevention);
}


// ==========================================
// DISEASE DETECTION - REAL AI BACKEND
// ==========================================

const leafInput = document.getElementById("leafInput");
const preview = document.getElementById("preview");
const detectBtn = document.getElementById("detectBtn");
const diseaseResult = document.getElementById("diseaseResult");
// ==========================================
// CROP HEALTH ANALYSIS MODE
// ==========================================

const analysisMode = document.getElementById("analysisMode");
const soilReportBox = document.getElementById("soilReportBox");
const soilReportInput = document.getElementById("soilReportInput");
const modeHelp = document.getElementById("modeHelp");

function updateAnalysisMode() {

  const completeMode = analysisMode?.value === "complete_health";

  if (soilReportBox) {
    soilReportBox.hidden = !completeMode;
  }

  if (modeHelp) {
    modeHelp.textContent = completeMode
      ? "Upload a leaf image and soil test report for complete crop health analysis."
      : "Upload a crop leaf image to identify the crop and possible disease.";
  }

  if (!completeMode && soilReportInput) {
    soilReportInput.value = "";
  }
}

analysisMode?.addEventListener("change", updateAnalysisMode);

updateAnalysisMode();
let selectedLeafImageUrl = null;

leafInput?.addEventListener("change", () => {
  const file = leafInput.files?.[0];

  if (selectedLeafImageUrl) {
    URL.revokeObjectURL(selectedLeafImageUrl);
    selectedLeafImageUrl = null;
  }

  if (diseaseResult) diseaseResult.replaceChildren();

  if (!file) {
    if (preview) preview.replaceChildren();
    return;
  }

  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    if (preview) {
      preview.textContent = "Please select a JPG, PNG, or WEBP image.";
    }
    leafInput.value = "";
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    if (preview) preview.textContent = "Image must be 5 MB or smaller.";
    leafInput.value = "";
    return;
  }

  selectedLeafImageUrl = URL.createObjectURL(file);

  if (preview) {
    preview.replaceChildren();

    const image = document.createElement("img");
    image.className = "preview-img";
    image.src = selectedLeafImageUrl;
    image.alt = "Selected leaf preview";

    preview.appendChild(image);
  }
});


detectBtn?.addEventListener("click", async () => {
  if (!diseaseResult) return;

  const file = leafInput?.files?.[0];
  const completeMode = analysisMode?.value === "complete_health";
  const soilFile = soilReportInput?.files?.[0];

  if (!file) {
    diseaseResult.textContent = "Please select a leaf image first.";
    return;
  }

  if (completeMode && !soilFile) {
    diseaseResult.textContent = "Please upload a soil test report.";
    return;
  }

  if (completeMode && soilFile.size > 10 * 1024 * 1024) {
    diseaseResult.textContent = "Soil report must be 10 MB or smaller.";
    return;
  }

  if (
    completeMode &&
    !["application/pdf", "image/jpeg", "image/png", "image/webp"].includes(soilFile.type)
  ) {
    diseaseResult.textContent = "Please upload a PDF, JPG, PNG or WEBP soil report.";
    return;
  }

  detectBtn.disabled = true;
  const oldText = detectBtn.textContent;
  detectBtn.textContent = "Analyzing...";
  diseaseResult.textContent = "AI is analyzing your crop. Please wait...";

  try {
    // Step 1: Analyze leaf image
    const leafForm = new FormData();
    leafForm.append("file", file);

    const leafResponse = await fetch(
      `${API_BASE_URL}/api/disease/analyze`,
      { method: "POST", body: leafForm }
    );

    const leafData = await leafResponse.json();

    if (!leafResponse.ok) {
      throw new Error(leafData.detail || "Leaf analysis failed.");
    }

    diseaseResult.replaceChildren();

    addResultHeading(diseaseResult, "🌿 Crop Disease Analysis");

    if (leafData.crop) {
      addResultParagraph(diseaseResult, `🌱 Crop: ${leafData.crop}`);
    }

    if (leafData.disease) {
      addResultParagraph(diseaseResult, `🔎 Predicted condition: ${leafData.disease}`);
    }

    if (typeof leafData.confidence === "number") {
      addResultParagraph(
        diseaseResult,
        `📊 Confidence: ${leafData.confidence.toFixed(2)}%`
      );
    }

    if (leafData.message) {
      addResultParagraph(diseaseResult, leafData.message);
    }

    if (Array.isArray(leafData.top_predictions) && leafData.top_predictions.length) {
      addResultHeading(diseaseResult, "Other Possible Predictions");

      const list = document.createElement("ul");

      leafData.top_predictions.forEach(prediction => {
        const item = document.createElement("li");
        item.textContent =
          `${prediction.crop || "Unknown"} — ` +
          `${prediction.condition || prediction.label || "Unknown"}` +
          (Number.isFinite(Number(prediction.confidence))
            ? ` (${Number(prediction.confidence).toFixed(2)}%)`
            : "");
        list.appendChild(item);
      });

      diseaseResult.appendChild(list);
    }

    if (leafData.recommendation) {
      addResultParagraph(diseaseResult, `💡 ${leafData.recommendation}`);
    }

    renderDiseaseGuide(diseaseResult, leafData.crop, leafData.disease);

    // Step 2: Read soil report in Complete mode
    if (completeMode) {
      addResultHeading(diseaseResult, "🧪 Soil Nutrient Analysis");
      addResultParagraph(diseaseResult, "Reading soil test report...");

      const soilForm = new FormData();
      soilForm.append("soil_report", soilFile);

      const soilResponse = await fetch(
        `${API_BASE_URL}/api/disease/analyze-soil-report`,
        { method: "POST", body: soilForm }
      );

      const soilData = await soilResponse.json();

      if (!soilResponse.ok) {
        throw new Error(soilData.detail || "Soil report analysis failed.");
      }

      diseaseResult.replaceChildren();

      addResultHeading(diseaseResult, "🌿 Complete Crop Health Analysis");

      if (leafData.crop) {
        addResultParagraph(diseaseResult, `🌱 Crop: ${leafData.crop}`);
      }

      if (leafData.disease) {
        addResultParagraph(diseaseResult, `🔎 Predicted condition: ${leafData.disease}`);
      }

      if (typeof leafData.confidence === "number") {
        addResultParagraph(
          diseaseResult,
          `📊 Confidence: ${leafData.confidence.toFixed(2)}%`
        );
      }
      renderDiseaseGuide(diseaseResult, leafData.crop, leafData.disease);

      addResultHeading(diseaseResult, "🧪 Extracted Soil Nutrients");

      const nutrients = soilData.soil_nutrients || {};

      ["nitrogen", "phosphorus", "potassium"].forEach(name => {
        const item = nutrients[name] || {};
        const value = item.value;

        addResultParagraph(
          diseaseResult,
          `${name.toUpperCase()}: ${
            value === null || value === undefined ? "Not detected" : value
          }${item.unit ? " " + item.unit : ""}`
        );
      });

      addResultParagraph(diseaseResult, soilData.note || "");

      addResultParagraph(
        diseaseResult,
        "⚠️ Nutrient values are shown in the units found in your report. " +
        "A fertilizer dose has not been calculated from these values."
      );
    }

    addResultHeading(diseaseResult, "👨‍🌾 Farmer Advisory");

    addResultParagraph(
      diseaseResult,
      "This is an AI-assisted preliminary analysis, not a confirmed diagnosis. " +
      "Verify results with a local agricultural expert before treatment."
    );

    addResultParagraph(
      diseaseResult,
      "Do not apply pesticides or fertilizer doses based only on this prediction."
    );

  } catch (error) {
    console.error("Crop health analysis error:", error);
    diseaseResult.textContent = `Error: ${error.message}`;
  } finally {
    detectBtn.disabled = false;
    detectBtn.textContent = oldText || "Analyze Crop";
  }
});



// ==========================================
// CROP RECOMMENDATION - FASTAPI BACKEND
// ==========================================

document.getElementById("cropBtn")?.addEventListener("click", async () => {

  const result = document.getElementById("cropResult");
  const button = document.getElementById("cropBtn");

  if (!result || !button) return;

  const fields = {
    nitrogen: "n",
    phosphorus: "p",
    potassium: "k",
    temperature: "temperature",
    humidity: "humidity",
    ph: "ph",
    rainfall: "rainfall"
  };

  const values = {};
  let invalid = false;

  for (const [key, id] of Object.entries(fields)) {
    const input = document.getElementById(id);
    const rawValue = input?.value.trim();

    if (rawValue === undefined || rawValue === "") {
      invalid = true;
      break;
    }

    const value = Number(rawValue);

    if (!Number.isFinite(value)) {
      invalid = true;
      break;
    }

    values[key] = value;
  }

  if (invalid) {
    result.textContent = "⚠️ Please enter all seven values correctly.";
    return;
  }

  const irrigation = document.getElementById("irrigation")?.value;

  if (!irrigation) {
    result.textContent = "⚠️ Please select your irrigation source.";
    return;
  }

  if (
    values.nitrogen < 0 || values.nitrogen > 200 ||
    values.phosphorus < 0 || values.phosphorus > 200 ||
    values.potassium < 0 || values.potassium > 200 ||
    values.temperature < -10 || values.temperature > 60 ||
    values.humidity < 0 || values.humidity > 100 ||
    values.ph < 0 || values.ph > 14 ||
    values.rainfall < 0 || values.rainfall > 5000
  ) {
    result.textContent = "⚠️ Please check your soil and weather values.";
    return;
  }

  // Include irrigation source in request
  values.irrigation = irrigation;

  button.disabled = true;
  button.textContent = "⏳ Getting Recommendation...";
  result.textContent = "🌱 AI is analyzing your farming conditions...";

  try {
    const response = await fetch(
      `${API_BASE_URL}/api/crop-recommendation/`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(values)
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.detail
          ? JSON.stringify(data.detail)
          : `Request failed (${response.status})`
      );
    }

    result.replaceChildren();

    const heading = document.createElement("h3");
    heading.textContent = "🌾 AI Crop Recommendation";
    result.appendChild(heading);

    const cropText = document.createElement("p");
    cropText.textContent =
      `Recommended Crop: ${data.recommended_crop || "Not available"}`;
    result.appendChild(cropText);

    if (data.confidence !== undefined) {
      const confidence = document.createElement("p");
      confidence.textContent =
        `Model Confidence: ${Number(data.confidence).toFixed(2)}%`;
      result.appendChild(confidence);
    }

    const irrigationText = document.createElement("p");
    irrigationText.textContent =
      `Irrigation Source: ${irrigation}`;
    result.appendChild(irrigationText);

    if (data.message) {
      const message = document.createElement("p");
      message.textContent = data.message;
      result.appendChild(message);
    }

  } catch (error) {
    console.error("Crop recommendation error:", error);
    result.textContent =
      `❌ ${error.message || "Could not get crop recommendation."}`;

  } finally {
    button.disabled = false;
    button.textContent = "🌱 Get AI Crop Recommendation";
  }
});


// ==========================================
// IRRIGATION - REAL AI BACKEND API
// ==========================================

document.getElementById("waterBtn")?.addEventListener("click", async () => {

  const crop = document.getElementById("cropType")?.value;
  const irrigation = document.getElementById("waterSource")?.value;
  const result = document.getElementById("waterResult");
  const button = document.getElementById("waterBtn");

  if (!result || !button) return;

  if (!crop || !irrigation) {
    result.textContent = "Please select crop and irrigation source.";
    return;
  }

  button.disabled = true;
  button.textContent = "Getting Advice...";
  result.textContent = "Please wait, generating irrigation advice...";

  try {

    const response = await fetch(
      `${API_BASE_URL}/api/irrigation-advisory/`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          crop: crop,
          irrigation: irrigation
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "Failed to get irrigation advice.");
    }

    result.innerHTML = "";

    const heading = document.createElement("h3");
    heading.textContent = `💧 Irrigation Advice for ${data.crop}`;
    result.appendChild(heading);

    const source = document.createElement("p");
    source.textContent = `Water Source: ${data.irrigation_source}`;
    result.appendChild(source);

    const list = document.createElement("ul");

    data.advisory.forEach((advice) => {
      const item = document.createElement("li");
      item.textContent = advice;
      list.appendChild(item);
    });

    result.appendChild(list);

    const message = document.createElement("p");
    message.textContent = data.message;
    result.appendChild(message);

  } catch (error) {

    console.error("Irrigation API Error:", error);

    result.textContent =
      "Unable to get irrigation advice. Please check that the backend is running.";

  } finally {

    button.disabled = false;
    button.textContent = "Get Irrigation Advice";

  }

});



 // ==========================================
 // FERTILIZER - BACKEND API
 // ==========================================

document.getElementById("fertBtn")?.addEventListener("click", async () => {

  const result = document.getElementById("fertResult");
  const button = document.getElementById("fertBtn");

  const crop = document.getElementById("fertCrop")?.value;
  const growthStage = document.getElementById("fertStage")?.value;

  const nitrogen = Number(document.getElementById("fertN")?.value);
  const phosphorus = Number(document.getElementById("fertP")?.value);
  const potassium = Number(document.getElementById("fertK")?.value);

  if (!result || !button) return;

  if (
    !crop ||
    !growthStage ||
    !Number.isFinite(nitrogen) ||
    !Number.isFinite(phosphorus) ||
    !Number.isFinite(potassium) ||
    nitrogen < 0 || nitrogen > 200 ||
    phosphorus < 0 || phosphorus > 200 ||
    potassium < 0 || potassium > 200
  ) {
    result.textContent = "Please enter valid crop and nutrient values (0–200).";
    return;
  }

  button.disabled = true;
  button.textContent = "Generating Advice...";
  result.textContent = "Please wait, checking soil nutrient values...";

  try {

    const response = await fetch(
      `${API_BASE_URL}/api/fertilizer-advisory/`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          crop: crop,
          growth_stage: growthStage,
          nitrogen: nitrogen,
          phosphorus: phosphorus,
          potassium: potassium
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "Unable to generate fertilizer advice.");
    }

    result.innerHTML = "";

    const heading = document.createElement("h3");
    heading.textContent = `🧪 Fertilizer Advice for ${data.crop}`;
    result.appendChild(heading);

    const stage = document.createElement("p");
    stage.textContent = `Growth Stage: ${data.growth_stage}`;
    result.appendChild(stage);

    const nutrientHeading = document.createElement("h4");
    nutrientHeading.textContent = "Soil Nutrients";
    result.appendChild(nutrientHeading);

    const nutrientList = document.createElement("ul");

    Object.entries(data.soil_nutrients).forEach(([name, value]) => {
      const item = document.createElement("li");
      item.textContent = `${name}: ${value}`;
      nutrientList.appendChild(item);
    });

    result.appendChild(nutrientList);

    const adviceHeading = document.createElement("h4");
    adviceHeading.textContent = "Recommendations";
    result.appendChild(adviceHeading);

    const adviceList = document.createElement("ul");

    data.advisory.forEach((advice) => {
      const item = document.createElement("li");
      item.textContent = advice;
      adviceList.appendChild(item);
    });

    result.appendChild(adviceList);

    const note = document.createElement("p");
    note.textContent = data.note;
    result.appendChild(note);

  } catch (error) {

    console.error("Fertilizer API Error:", error);

    result.textContent =
      "Unable to get fertilizer advice. Please check that the backend is running.";

  } finally {

    button.disabled = false;
    button.textContent = "Generate Fertilizer Advice";

  }

});

// ==========================================
// RECORDS - DEMO DATA
// ==========================================

const recordsBox = document.getElementById("recordsBox");

if (recordsBox) {
  const records = [
    "Disease Detection — Tomato — Demo — Today",
    "Irrigation — Wheat — Demo estimate — Today",
    "Fertilizer — Wheat — Soil test recommended",
    "Crop Recommendation — Maize — Demo"
  ];

  recordsBox.replaceChildren();

  records.forEach(record => {
    const paragraph = document.createElement("p");
    paragraph.style.cssText =
      "padding:12px;border-bottom:1px solid #e8efec;margin:0";
    paragraph.textContent = `📌 ${record}`;
    recordsBox.appendChild(paragraph);
  });
}


// ==========================================
// LOAD CROPS FROM FASTAPI
// ==========================================

async function loadCropsFromBackend() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/crops/`);

    if (!response.ok) {
      throw new Error(`Could not load crops (${response.status})`);
    }

    const data = await response.json();
    const crops = Array.isArray(data) ? data : data.crops;

    if (!Array.isArray(crops)) {
      throw new Error("Unexpected crops API response format.");
    }

    displayCrops(crops);

    const healthyCount = crops.filter(crop =>
      String(crop.status || "").trim().toLowerCase() === "healthy"
    ).length;

    const attentionCount = crops.length - healthyCount;

    const totalElement = document.getElementById("totalCropsCount");
    const healthyElement = document.getElementById("healthyCropsCount");
    const attentionElement = document.getElementById("attentionCropsCount");

    if (totalElement) totalElement.textContent = crops.length;
    if (healthyElement) healthyElement.textContent = healthyCount;
    if (attentionElement) attentionElement.textContent = attentionCount;

    const errorBox = document.getElementById("cropLoadError");
    if (errorBox) errorBox.textContent = "";

    console.log("Backend crops loaded:", crops);
    console.log("Total crops:", crops.length);
    console.log("Healthy crops:", healthyCount);
    console.log("Needs attention:", attentionCount);

    return crops;

  } catch (error) {
    console.error("FastAPI connection error:", error);

    const errorBox = document.getElementById("cropLoadError");

    if (errorBox) {
      errorBox.textContent =
        "Could not load crops. Please make sure FastAPI is running.";
    }

    return null;
  }
}


// ==========================================
// DISPLAY CROPS + EDIT AND DELETE BUTTONS
// ==========================================

function displayCrops(crops) {
  const cropList = document.querySelector(".crop-list");

  if (!cropList) {
    console.error("Crop list element .crop-list was not found.");
    return;
  }

  cropList.replaceChildren();

  if (crops.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.textContent = "No crops yet. Add your first crop!";
    cropList.appendChild(emptyMessage);
    return;
  }

  crops.forEach(crop => {
    const cropElement = document.createElement("div");
    cropElement.className = "crop";

    let icon = "🌱";
    let iconClass = "wheat";
    const cropName = String(crop.name || "").toLowerCase();

    if (cropName.includes("tomato")) {
      icon = "🍅";
      iconClass = "tomato";
    } else if (cropName.includes("maize")) {
      icon = "🌽";
      iconClass = "maize";
    } else if (cropName.includes("wheat")) {
      icon = "🌾";
      iconClass = "wheat";
    }

    const image = document.createElement("div");
    image.className = `crop-img ${iconClass}`;
    image.textContent = icon;

    const details = document.createElement("div");

    const name = document.createElement("b");
    name.textContent = crop.name ?? "Unnamed crop";

    const area = document.createElement("small");
    area.textContent = `Area: ${crop.area} Acres`;

    const stage = document.createElement("small");
    stage.textContent = `Stage: ${crop.stage}`;

    details.append(name, area, stage);

    const status = document.createElement("em");
    status.textContent = crop.status ?? "Unknown";
    status.className =
      String(crop.status || "").trim().toLowerCase() === "healthy"
        ? ""
        : "warning";

    cropElement.append(image, details, status);

    const buttonStyle =
      "margin-left:8px;padding:8px 10px;color:white;border:0;" +
      "border-radius:6px;cursor:pointer;";

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "✏️ Edit";
    editButton.style.cssText = buttonStyle + "background:#2474c6;";

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "🗑 Delete";
    deleteButton.style.cssText = buttonStyle + "background:#dc3545;";

    if (crop.id == null) {
      editButton.disabled = true;
      deleteButton.disabled = true;
      editButton.title = "Crop ID is missing";
      deleteButton.title = "Crop ID is missing";
    } else {
      editButton.addEventListener("click", async () => {
        await editCrop(crop, editButton);
      });

      deleteButton.addEventListener("click", async () => {
        await deleteCrop(crop.id, deleteButton);
      });
    }

    cropElement.append(editButton, deleteButton);
    cropList.appendChild(cropElement);
  });
}


// ==========================================
// EDIT / UPDATE CROP IN DATABASE
// ==========================================

async function editCrop(crop, button) {
  const name = window.prompt("Crop name:", crop.name ?? "");
  if (name === null) return;

  if (!name.trim()) {
    window.alert("Crop name cannot be empty.");
    return;
  }

  const areaText = window.prompt(
    "Area in acres:",
    String(crop.area ?? "")
  );

  if (areaText === null) return;

  const area = Number(areaText);

  if (!areaText.trim() || !Number.isFinite(area) || area <= 0) {
    window.alert("Please enter an area greater than zero.");
    return;
  }

  const stage = window.prompt("Growth stage:", crop.stage ?? "Growing");
  if (stage === null) return;

  if (!stage.trim()) {
    window.alert("Growth stage cannot be empty.");
    return;
  }

  const status = window.prompt(
    "Status (Healthy / Check Disease / Needs Attention):",
    crop.status ?? "Healthy"
  );

  if (status === null) return;

  if (!status.trim()) {
    window.alert("Status cannot be empty.");
    return;
  }

  button.disabled = true;
  button.textContent = "Saving...";

  try {
    const response = await fetch(
      `${API_BASE_URL}/api/crops/${encodeURIComponent(crop.id)}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          area,
          stage: stage.trim(),
          status: status.trim()
        })
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        errorText || `Failed to update crop (${response.status})`
      );
    }

    await loadCropsFromBackend();
    window.alert("Crop updated successfully! 🌱");

  } catch (error) {
    console.error("Update crop error:", error);

    window.alert(
      "Could not update crop. Check that the backend PUT endpoint is working."
    );

    button.disabled = false;
    button.textContent = "✏️ Edit";
  }
}


// ==========================================
// ADD NEW CROP
// ==========================================

const addCropBtn = document.getElementById("addCropBtn");

addCropBtn?.addEventListener("click", async () => {
  const nameInput = document.getElementById("newCropName");
  const areaInput = document.getElementById("newCropArea");
  const stageInput = document.getElementById("newCropStage");
  const statusInput = document.getElementById("newCropStatus");
  const result = document.getElementById("addCropResult");

  if (!nameInput || !areaInput || !stageInput || !statusInput || !result) {
    console.error("One or more Add Crop form elements are missing.");
    return;
  }

  const name = nameInput.value.trim();
  const area = Number(areaInput.value);
  const stage = stageInput.value;
  const status = statusInput.value;

  if (!name) {
    result.textContent = "⚠️ Please enter a crop name.";
    return;
  }

  if (
    areaInput.value.trim() === "" ||
    !Number.isFinite(area) ||
    area <= 0
  ) {
    result.textContent =
      "⚠️ Please enter a valid area greater than zero.";
    return;
  }

  try {
    result.textContent = "⏳ Adding crop...";

    const response = await fetch(`${API_BASE_URL}/api/crops/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name,
        area,
        stage,
        status
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        errorText || `Failed to add crop (${response.status})`
      );
    }

    const newCrop = await response.json();

    result.textContent =
      `✅ ${newCrop.name || name} added successfully!`;

    nameInput.value = "";
    areaInput.value = "";

    await loadCropsFromBackend();

  } catch (error) {
    console.error("Add crop error:", error);

    result.textContent =
      "❌ Could not add crop. Check FastAPI and the browser console.";
  }
});


// ==========================================
// DELETE CROP FROM DATABASE
// ==========================================

async function deleteCrop(cropId, button) {
  if (!window.confirm("Are you sure you want to delete this crop?")) {
    return;
  }

  button.disabled = true;
  button.textContent = "Deleting...";

  try {
    const response = await fetch(
      `${API_BASE_URL}/api/crops/${encodeURIComponent(cropId)}`,
      {
        method: "DELETE"
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        errorText || `Failed to delete crop (${response.status})`
      );
    }

    await loadCropsFromBackend();
    window.alert("Crop deleted successfully! 🌱");

  } catch (error) {
    console.error("Delete crop error:", error);

    window.alert(
      "Could not delete crop. Check the backend and try again."
    );

    button.disabled = false;
    button.textContent = "🗑 Delete";
  }
}


// ==========================================
// START APPLICATION
// ==========================================

// Crops will load after successful login.

// ==========================================
// AGRISMART AI - LIVE WEATHER
// ==========================================

const weatherBtn = document.getElementById("weatherBtn");

if (weatherBtn) {
  weatherBtn.addEventListener("click", async () => {

    const cityInput = document.getElementById("weatherCity");
    const weatherResult = document.getElementById("weatherResult");

    const city = cityInput.value.trim();

    if (!city) {
      weatherResult.innerHTML = "<p>Please enter a city name.</p>";
      return;
    }

    weatherBtn.disabled = true;
    weatherBtn.textContent = "Loading...";
    weatherResult.innerHTML = "<p>Fetching live weather...</p>";

    try {

      // Find city coordinates
      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
      );

      if (!geoResponse.ok) {
        throw new Error("Could not find city.");
      }

      const geoData = await geoResponse.json();

      if (!geoData.results || geoData.results.length === 0) {
        throw new Error("City not found. Please check the city name.");
      }

      const place = geoData.results[0];

      // Get current weather
      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&timezone=auto`
      );

      if (!weatherResponse.ok) {
        throw new Error("Weather service is unavailable.");
      }

      const weatherData = await weatherResponse.json();
      const current = weatherData.current;

      const weatherConditions = {
        0: ["☀️", "Clear Sky"],
        1: ["🌤️", "Mainly Clear"],
        2: ["⛅", "Partly Cloudy"],
        3: ["☁️", "Overcast"],
        45: ["🌫️", "Fog"],
        48: ["🌫️", "Rime Fog"],
        51: ["🌦️", "Light Drizzle"],
        53: ["🌦️", "Moderate Drizzle"],
        55: ["🌧️", "Heavy Drizzle"],
        61: ["🌧️", "Light Rain"],
        63: ["🌧️", "Moderate Rain"],
        65: ["🌧️", "Heavy Rain"],
        71: ["🌨️", "Light Snow"],
        73: ["🌨️", "Moderate Snow"],
        75: ["❄️", "Heavy Snow"],
        80: ["🌦️", "Rain Showers"],
        81: ["🌧️", "Moderate Rain Showers"],
        82: ["⛈️", "Heavy Rain Showers"],
        95: ["⛈️", "Thunderstorm"]
      };

      const condition =
        weatherConditions[current.weather_code] || ["🌡️", "Unknown"];

      weatherResult.innerHTML = `
        <div class="big-weather">
          <span>${condition[0]}</span>
          <h2>${current.temperature_2m}°C</h2>
          <h3>${condition[1]}</h3>
          <p><strong>City:</strong> ${place.name}, ${place.country}</p>
          <p><strong>Feels Like:</strong> ${current.apparent_temperature}°C</p>
          <p><strong>Humidity:</strong> ${current.relative_humidity_2m}%</p>
          <p><strong>Wind:</strong> ${current.wind_speed_10m} km/h</p>
          <p><strong>Precipitation:</strong> ${current.precipitation} mm</p>
          <small>Live weather data from Open-Meteo</small>
        </div>
      `;

    } catch (error) {

      weatherResult.innerHTML = `
        <p>Weather Error: ${error.message}</p>
      `;

    } finally {

      weatherBtn.disabled = false;
      weatherBtn.textContent = "Check Weather";

    }

  });
}

// ==========================================
// AGRISMART AI - LOGIN / SIGNUP SYSTEM
// ==========================================

const authScreen = document.getElementById("authScreen");
const appContainer = document.querySelector(".app");

const authTitle = document.getElementById("authTitle");
const registerNameBox = document.getElementById("registerNameBox");
const registerName = document.getElementById("registerName");
const authEmail = document.getElementById("authEmail");
const authPassword = document.getElementById("authPassword");
const authSubmitBtn = document.getElementById("authSubmitBtn");
const authSwitchText = document.getElementById("authSwitchText");
const authSwitchBtn = document.getElementById("authSwitchBtn");
const authMessage = document.getElementById("authMessage");

let authMode = "login";

function showLoginScreen() {
  authScreen.style.display = "flex";
  appContainer.style.display = "none";
}

function showApp(user) {
  authScreen.style.display = "none";
  appContainer.style.display = "";

  const profileName = document.querySelector(".profile strong");
  const welcomeName = document.querySelector(".welcome h2 span");

  if (profileName && user.full_name) {
    profileName.textContent = user.full_name;
  }

  if (welcomeName && user.full_name) {
    welcomeName.textContent = user.full_name + "!";
  }

  loadCropsFromBackend();
}

function setAuthMode(mode) {
  authMode = mode;
  authMessage.textContent = "";

  if (mode === "signup") {
    authTitle.textContent = "Create Farmer Account";
    registerNameBox.hidden = false;
    authSubmitBtn.textContent = "Create Account";
    authSwitchText.textContent = "Already have an account?";
    authSwitchBtn.textContent = "Login";
  } else {
    authTitle.textContent = "Farmer Login";
    registerNameBox.hidden = true;
    authSubmitBtn.textContent = "Login";
    authSwitchText.textContent = "Don't have an account?";
    authSwitchBtn.textContent = "Sign Up";
  }
}

authSwitchBtn.addEventListener("click", function () {
  setAuthMode(authMode === "login" ? "signup" : "login");
});

authSubmitBtn.addEventListener("click", async function () {
  const email = authEmail.value.trim();
  const password = authPassword.value;
  const fullName = registerName.value.trim();

  if (!email || !password) {
    authMessage.textContent = "Please enter email and password.";
    return;
  }

  if (authMode === "signup" && !fullName) {
    authMessage.textContent = "Please enter your full name.";
    return;
  }

  authSubmitBtn.disabled = true;
  authMessage.textContent = "Please wait...";

  try {
    const endpoint = authMode === "signup"
      ? "/api/auth/register"
      : "/api/auth/login";

    const requestBody = authMode === "signup"
      ? { full_name: fullName, email: email, password: password }
      : { email: email, password: password };

    const response = await fetch(API_BASE_URL + endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(requestBody)
    });

    const data = await response.json();

    if (!response.ok) {
      const errorText = Array.isArray(data.detail)
        ? data.detail.map(item => item.msg).join(", ")
        : (data.detail || "Something went wrong.");

      throw new Error(errorText);
    }

    if (authMode === "signup") {
      authMessage.textContent = "Account created! Please login.";
      authMessage.style.color = "green";

      authEmail.value = email;
      authPassword.value = "";
      registerName.value = "";

      setAuthMode("login");
      authMessage.textContent = "Account created! Please login.";
      authMessage.style.color = "green";
    } else {
      if (!data.access_token) {
        throw new Error("Login token was not received.");
      }

      sessionStorage.setItem("agrismart_access_token", data.access_token);

      const userResponse = await fetch(API_BASE_URL + "/api/auth/me", {
        headers: {
          "Authorization": "Bearer " + data.access_token
        }
      });

      if (!userResponse.ok) {
        sessionStorage.removeItem("agrismart_access_token");
        throw new Error("Could not load your account details.");
      }

      const user = await userResponse.json();
      showApp(user);
    }

  } catch (error) {
    authMessage.textContent = error.message;
    authMessage.style.color = "red";
  } finally {
    authSubmitBtn.disabled = false;
  }
});

// Check existing login session
async function checkLoginSession() {
  showLoginScreen();

  const token = sessionStorage.getItem("agrismart_access_token");

  if (!token) {
    return;
  }

  try {
    const response = await fetch(API_BASE_URL + "/api/auth/me", {
      headers: {
        "Authorization": "Bearer " + token
      }
    });

    if (!response.ok) {
      throw new Error("Session expired.");
    }

    const user = await response.json();
    showApp(user);

  } catch (error) {
    sessionStorage.removeItem("agrismart_access_token");
    showLoginScreen();
  }
}

setAuthMode("login");
checkLoginSession();

// ==========================================
// FORGOT PASSWORD
// ==========================================

const forgotPasswordBtn = document.getElementById("forgotPasswordBtn");

if (forgotPasswordBtn) {
  forgotPasswordBtn.addEventListener("click", async function () {

    const email = authEmail.value.trim();

    if (!email) {
      authMessage.textContent = "Please enter your registered email first.";
      authMessage.style.color = "red";
      authEmail.focus();
      return;
    }

    forgotPasswordBtn.disabled = true;
    authMessage.textContent = "Sending reset link...";
    authMessage.style.color = "blue";

    try {
      const response = await fetch(
        API_BASE_URL + "/api/auth/forgot-password",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ email: email })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Unable to send reset link.");
      }

      authMessage.textContent =
        "If your account exists, a password reset link has been sent to your email.";

      authMessage.style.color = "green";

    } catch (error) {
      authMessage.textContent = error.message;
      authMessage.style.color = "red";

    } finally {
      forgotPasswordBtn.disabled = false;
    }
  });
}

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
  logoutBtn.addEventListener("click", function () {

    sessionStorage.removeItem("token");

    const authPassword = document.getElementById("authPassword");
    const authMessage = document.getElementById("authMessage");

    if (authPassword) authPassword.value = "";
    if (authMessage) authMessage.textContent = "";

    showLoginScreen();

  });
}

// ==========================================
// FERTILIZER RECOMMENDATION
// ==========================================

const fertBtn = document.getElementById("fertBtn");

if (fertBtn) {
  fertBtn.addEventListener("click", async function () {

    const result = document.getElementById("fertResult");

    const crop = document.getElementById("fertCrop").value;
    const growthStage = document.getElementById("fertStage").value;

    const nitrogen = Number(document.getElementById("fertN").value);
    const phosphorus = Number(document.getElementById("fertP").value);
    const potassium = Number(document.getElementById("fertK").value);

    if (
      nitrogen < 0 || nitrogen > 200 ||
      phosphorus < 0 || phosphorus > 200 ||
      potassium < 0 || potassium > 200
    ) {
      result.innerHTML = "Please enter NPK values between 0 and 200.";
      return;
    }

    result.innerHTML = "Generating fertilizer advice...";

    try {

      const response = await fetch(
        `${API_BASE_URL}/api/fertilizer-advisory/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            crop: crop,
            growth_stage: growthStage,
            nitrogen: nitrogen,
            phosphorus: phosphorus,
            potassium: potassium
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Request failed");
      }

      result.innerHTML = `
        <h3>Fertilizer Recommendation</h3>
        <p><b>Crop:</b> ${data.crop}</p>
        <p><b>Growth Stage:</b> ${data.growth_stage}</p>
        <p><b>NPK Values:</b></p>
       <p>N: ${data.soil_nutrients.Nitrogen}</p>
<p>P: ${data.soil_nutrients.Phosphorus}</p>
<p>K: ${data.soil_nutrients.Potassium}</p>
        <p><b>Advice:</b> ${data.advisory}</p>
        <p>${data.note || ""}</p>
      `;

    } catch (error) {
      result.innerHTML = "Error: " + error.message;
    }

  });
}


// ==========================================
// AGRISMART AI - IMPROVED ENGLISH / URDU
// ==========================================

const appTranslations = {
  "Dashboard": "ڈیش بورڈ",
  "Crop Disease Detection": "فصل کی بیماری کی شناخت",
  "Crop Recommendation": "فصل کی سفارش",
  "Irrigation Recommendation": "آبپاشی کی سفارش",
  "Fertilizer Recommendation": "کھاد کی سفارش",
  "Weather": "موسم",
  "My Records": "میرا ریکارڈ",
  "AI Assistant": "مصنوعی ذہانت کا معاون",
  "Add New Crop": "نئی فصل شامل کریں",
  "Logout": "لاگ آؤٹ",
  "Farmer": "کسان",
  "Welcome,": "خوش آمدید،",
  "Let's make your farming smarter with AI.": "آئیے مصنوعی ذہانت کے ذریعے اپنی کاشتکاری کو بہتر بنائیں۔",
  "Total Crops": "کل فصلیں",
  "Healthy Crops": "صحت مند فصلیں",
  "Needs Attention": "توجہ کی ضرورت",
  "Disease Reports": "بیماری کی رپورٹس",
  "View Details →": "تفصیلات دیکھیں ←",
  "Recent Activity": "حالیہ سرگرمیاں",
  "View All →": "سب دیکھیں ←",
  "Disease Detected": "بیماری کی شناخت",
  "Fertilizer Suggestion": "کھاد کی تجویز",
  "Weather Update": "موسم کی تازہ صورتحال",
  "My Crops": "میری فصلیں",
  "Quick Actions": "فوری اقدامات",
  "Detect Disease": "بیماری کی شناخت کریں",
  "Get Crop Recommendation": "فصل کی سفارش حاصل کریں",
  "Get Irrigation Plan": "آبپاشی کا منصوبہ حاصل کریں",
  "Get Fertilizer Suggestion": "کھاد کی تجویز حاصل کریں",
  "Current Weather": "موجودہ موسم",
  "Partly Cloudy": "جزوی ابر آلود",
  "Humidity": "نمی",
  "Wind": "ہوا",
  "Today": "آج",
  "Thu": "جمعرات",
  "Fri": "جمعہ",
  "Ask your farming questions": "اپنی کاشتکاری سے متعلق سوالات پوچھیں",
  "Type your question...": "اپنا سوال لکھیں...",
  "Crop": "فصل",
  "Crop Name": "فصل کا نام",
  "Area (Acres)": "رقبہ (ایکڑ)",
  "Area": "رقبہ",
  "Stage": "مرحلہ",
  "Growth Stage": "نشوونما کا مرحلہ",
  "Status": "حالت",
  "Seed": "بیج",
  "Seedling": "پودے کا ابتدائی مرحلہ",
  "Early Growth": "ابتدائی نشوونما",
  "Vegetative": "نشوونما",
  "Flowering": "پھول آنے کا مرحلہ",
  "Growing": "بڑھوتری",
  "Maturity": "پختگی",
  "Harvesting": "کٹائی",
  "Healthy": "صحت مند",
  "Check Disease": "بیماری کی جانچ کریں",
  "Needs Attention": "توجہ کی ضرورت",
  "Edit": "ترمیم کریں",
  "Delete": "حذف کریں",
  "Nitrogen": "نائٹروجن",
  "Phosphorus": "فاسفورس",
  "Potassium": "پوٹاشیم",
  "Temperature": "درجہ حرارت",
  "Humidity (%)": "نمی (%)",
  "Soil pH": "مٹی کا پی ایچ",
  "Rainfall": "بارش",
  "Irrigation Source": "آبپاشی کا ذریعہ",
  "Select irrigation source": "آبپاشی کا ذریعہ منتخب کریں",
  "Select water source": "پانی کا ذریعہ منتخب کریں",
  "Canal Water": "نہری پانی",
  "Tube Well": "ٹیوب ویل",
  "Barani (Rain-fed)": "بارانی (بارش پر منحصر)",
  "Get AI Crop Recommendation": "اے آئی فصل کی سفارش حاصل کریں",
  "Get Irrigation Advice": "آبپاشی کا مشورہ حاصل کریں",
  "Generate Fertilizer Advice": "کھاد کا مشورہ حاصل کریں",
  "Enter City Name": "شہر کا نام درج کریں",
  "Get Live Weather": "موجودہ موسم دیکھیں",
  "Check Weather": "موسم چیک کریں",
  "Add your crop information to your AgriSmart AI records.": "اپنی فصل کی معلومات ایگری اسمارٹ اے آئی ریکارڈ میں شامل کریں۔",
  "Add Crop": "فصل شامل کریں",
  "My Records": "میرا ریکارڈ",
  "Your farming activity is saved.": "آپ کی کاشتکاری کی سرگرمیاں محفوظ ہیں۔",
  "Create Farmer Account": "کسان کا اکاؤنٹ بنائیں",
  "Farmer Login": "کسان لاگ اِن",
  "Create Account": "اکاؤنٹ بنائیں",
  "Login": "لاگ اِن",
  "Sign Up": "رجسٹر کریں",
  "Already have an account?": "کیا آپ کا پہلے سے اکاؤنٹ ہے؟",
  "Don't have an account?": "کیا آپ کا اکاؤنٹ نہیں ہے؟",
  "Forgot Password?": "پاس ورڈ بھول گئے؟",
  "Enter your full name": "اپنا پورا نام درج کریں",
  "Enter your email": "اپنا ای میل درج کریں",
  "Enter your password": "اپنا پاس ورڈ درج کریں",
  "English": "انگریزی",
  "Urdu": "اردو"
};

const appLanguage = document.getElementById("appLanguage");

// Keep original text so switching back to English works.
const originalTextNodes = new WeakMap();
const originalAttributes = new WeakMap();

function translateText(text, language) {
  if (language !== "ur") return text;

  const trimmed = text.trim();

  if (appTranslations[trimmed]) {
    return text.replace(trimmed, appTranslations[trimmed]);
  }

  // Translate crop area labels such as "Area: 6 Acres".
  let translated = text.replace(
    /\bArea:\s*(\d+(?:\.\d+)?)\s*Acres?\b/gi,
    "رقبہ: $1 ایکڑ"
  );

  // Translate crop growth-stage labels.
  translated = translated.replace(
    /\bStage:\s*(Seedling|Seed|Early Growth|Vegetative|Flowering|Growing|Maturity|Harvesting)\b/gi,
    (match, stage) => {
      return "مرحلہ: " + (appTranslations[stage] || stage);
    }
  );

  return translated;
}

function translateAgriSmart(language) {
  const isUrdu = language === "ur";

  document.documentElement.lang = isUrdu ? "ur" : "en";
  document.documentElement.dir = isUrdu ? "rtl" : "ltr";

  // Translate normal page text.
  const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT
  );

  let node;

  while ((node = walker.nextNode())) {
    const parent = node.parentElement;

    if (!parent) continue;

    // Do not translate user chat messages or AI responses here.
    if (parent.closest("script, style, #chat")) continue;

    if (!originalTextNodes.has(node)) {
      originalTextNodes.set(node, node.nodeValue);
    }

    const original = originalTextNodes.get(node);
    node.nodeValue = translateText(original, language);
  }

  // Translate placeholders, titles and accessibility labels.
  document.querySelectorAll(
    "[placeholder], [title], [aria-label]"
  ).forEach(element => {
    ["placeholder", "title", "aria-label"].forEach(attribute => {
      if (!element.hasAttribute(attribute)) return;

      const key = element.tagName + "-" + attribute;

      let saved = originalAttributes.get(element);

      if (!saved) {
        saved = {};
        originalAttributes.set(element, saved);
      }

      if (!(attribute in saved)) {
        saved[attribute] = element.getAttribute(attribute);
      }

      const original = saved[attribute];
      element.setAttribute(
        attribute,
        translateText(original, language)
      );
    });
  });

  // Translate dropdown options.
  document.querySelectorAll("option").forEach(option => {
    if (!originalTextNodes.has(option.firstChild) && option.firstChild) {
      originalTextNodes.set(option.firstChild, option.firstChild.nodeValue);
    }

    if (option.firstChild) {
      const original = originalTextNodes.get(option.firstChild);
      option.firstChild.nodeValue = translateText(original, language);
    }
  });

  localStorage.setItem("agrismart_language", language);
}

// Apply saved language.
if (appLanguage) {
  const savedLanguage =
    localStorage.getItem("agrismart_language") || "en";

  appLanguage.value = savedLanguage;
  translateAgriSmart(savedLanguage);

  appLanguage.addEventListener("change", () => {
    translateAgriSmart(appLanguage.value);
  });
}

// Translate newly added dashboard content as well.
const translationObserver = new MutationObserver(() => {
  const language =
    localStorage.getItem("agrismart_language") || "en";

  if (language === "ur") {
    translateAgriSmart("ur");
  }
});

translationObserver.observe(document.body, {
  childList: true,
  subtree: true
});
