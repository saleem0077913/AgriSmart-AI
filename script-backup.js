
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
 // AI CHAT - DEMO
 // ==========================================

 const chat = document.getElementById("chat");
 const chatInput = document.getElementById("chatInput");

 function sendMessage() {
   const message = chatInput?.value.trim();

   if (!message || !chat || !chatInput) return;

   const userMessage = document.createElement("div");
   userMessage.className = "msg user";
   userMessage.textContent = message;
   chat.appendChild(userMessage);

   chatInput.value = "";
   chat.scrollTop = chat.scrollHeight;

   const botMessage = document.createElement("div");
   botMessage.className = "msg bot";
   botMessage.textContent =
     "Thanks for your question. 🌱 This is a demo response. " +
     "Check soil moisture, crop stage, irrigation and visible leaf symptoms. " +
     "Connect an AI API for real AI-powered advice.";

   chat.appendChild(botMessage);
   chat.scrollTop = chat.scrollHeight;
 }

 document.getElementById("sendBtn")?.addEventListener("click", sendMessage);

 chatInput?.addEventListener("keydown", event => {
   if (event.key === "Enter") sendMessage();
 });


 // ==========================================
 // CROP + DISEASE INFORMATION DATABASE
 // ==========================================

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
       "Use only registered products recommended for tomato late blight."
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

 function getDiseaseGuide(diseaseName) {
   const normalized = String(diseaseName || "").toLowerCase().trim();

   for (const [key, guide] of Object.entries(diseaseGuides)) {
     if (normalized.includes(key)) return guide;
   }

   return null;
 }

 function renderDiseaseGuide(container, crop, disease) {
   addResultHeading(container, "📖 Disease Details");

   const guide = getDiseaseGuide(disease);

   if (!disease) {
     addResultParagraph(
       container,
       "The AI did not provide a clear disease name. Check the plant symptoms and consult an agricultural expert."
     );
     return;
   }

   if (!guide) {
     addResultParagraph(
       container,
       `The model predicted "${disease}" for ${crop || "the uploaded crop"}. ` +
       "Disease-specific details are not available in this guide yet. " +
       "Do not assume a diagnosis from the prediction alone."
     );

     addResultList(container, "🔍 What to Check", [
       "Inspect several leaves, stems and fruits for visible changes.",
       "Check when the symptoms began and whether they are spreading.",
       "Compare the symptoms with reliable crop-specific guidance."
     ]);

     addResultList(container, "🩺 Safe Management Steps", [
       "Avoid applying chemicals until the disease is reasonably identified.",
       "Keep tools clean and avoid moving potentially infected plant material between crops.",
       "Ask a local agricultural extension officer for crop-specific advice."
     ]);

     addResultList(container, "🛡️ General Prevention", [
       "Use healthy planting material.",
       "Maintain suitable plant spacing and airflow.",
       "Monitor plants regularly and remove crop debris when appropriate."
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

   if (!file) {
     diseaseResult.textContent = "Please select a leaf image first.";
     return;
   }

   detectBtn.disabled = true;
   const oldText = detectBtn.textContent;
   detectBtn.textContent = "Analyzing...";
   diseaseResult.textContent =
     "AI is analyzing your leaf image. Please wait...";

   try {
     const formData = new FormData();
     formData.append("file", file);

     const response = await fetch(
       `${API_BASE_URL}/api/disease/analyze`,
       {
         method: "POST",
         body: formData
       }
     );

     let data;

     try {
       data = await response.json();
     } catch {
       throw new Error(
         "Backend returned an invalid response. Check that the backend is running."
       );
     }

     if (!response.ok) {
       throw new Error(
         typeof data.detail === "string"
           ? data.detail
           : `Analysis failed: ${response.status}`
       );
     }

     diseaseResult.replaceChildren();

     const heading = document.createElement("h3");
     heading.textContent =
       data.analysis_status === "uncertain"
         ? "🌿 AI Result Is Uncertain"
         : "🌿 AI Disease Analysis";

     diseaseResult.appendChild(heading);

     if (data.crop) {
       addResultParagraph(diseaseResult, `🌱 Crop: ${data.crop}`);
     }

     if (data.disease) {
       addResultParagraph(
         diseaseResult,
         `🔎 Predicted condition: ${data.disease}`
       );
     }

     if (typeof data.confidence === "number") {
       addResultParagraph(
         diseaseResult,
         `📊 Model confidence: ${data.confidence.toFixed(2)}%`
       );
     }

     if (data.message) {
       addResultParagraph(diseaseResult, data.message);
     }

     // Other possible predictions
     if (
       Array.isArray(data.top_predictions) &&
       data.top_predictions.length
     ) {
       addResultHeading(diseaseResult, "🔎 Other Possible Predictions");

       const list = document.createElement("ul");

       data.top_predictions.forEach(prediction => {
         const item = document.createElement("li");
         const score = Number(prediction.confidence);

         item.textContent =
           `${prediction.crop || "Unknown crop"} — ` +
           `${prediction.condition || prediction.label || "Unknown condition"}` +
           (Number.isFinite(score) ? ` (${score.toFixed(2)}%)` : "");

         list.appendChild(item);
       });

       diseaseResult.appendChild(list);
     }

     // Backend recommendation
     if (data.recommendation) {
       addResultParagraph(
         diseaseResult,
         `💡 Backend recommendation: ${data.recommendation}`
       );
     }

     // Disease details, symptoms, causes, treatment and prevention
     renderDiseaseGuide(
       diseaseResult,
       data.crop,
       data.disease
     );

     // Farmer advisory
     addResultHeading(diseaseResult, "👨‍🌾 Farmer Advisory");

     addResultParagraph(
       diseaseResult,
       "This result is an AI prediction, not a confirmed diagnosis. " +
       "Compare the predicted condition with actual symptoms. " +
       "If the crop is deteriorating or the disease is spreading, " +
       "contact a local agricultural extension officer before treatment."
     );

     addResultParagraph(
       diseaseResult,
       "⚠️ Model confidence is not the same as diagnostic certainty. " +
       "Do not choose a pesticide or its application rate from this result alone."
     );

   } catch (error) {
     console.error("Disease analysis error:", error);

     diseaseResult.textContent =
       `Error: ${error.message || "Could not analyze the image."}`;
   } finally {
     detectBtn.disabled = false;
     detectBtn.textContent = oldText || "Analyze Leaf";
   }
 });


 // ==========================================
 // CROP RECOMMENDATION - DEMO
 // ==========================================

 document.getElementById("cropBtn")?.addEventListener("click", () => {
   const n = Number(document.getElementById("n")?.value);
   const p = Number(document.getElementById("p")?.value);
   const k = Number(document.getElementById("k")?.value);
   const ph = Number(document.getElementById("ph")?.value);

   const result = document.getElementById("cropResult");
   if (!result) return;

   if (![n, p, k, ph].every(Number.isFinite)) {
     result.textContent = "Please enter valid soil values.";
     return;
   }

   const crop = n > 70 && ph >= 6 && ph <= 7.5
     ? "Wheat"
     : "Maize";

   result.textContent =
     `🌾 Demo recommendation: ${crop}. ` +
     `Values: N=${n}, P=${p}, K=${k}, pH=${ph}. ` +
     "Confirm with local soil testing and agronomic advice.";
 });


 // ==========================================
 // IRRIGATION - DEMO
 // ==========================================

 document.getElementById("waterBtn")?.addEventListener("click", () => {
   const crop = document.getElementById("cropType")?.value || "Crop";
   const moisture = Number(document.getElementById("moisture")?.value);
   const temperature = Number(document.getElementById("temp")?.value);
   const result = document.getElementById("waterResult");

   if (!result) return;

   if (
     !Number.isFinite(moisture) ||
     !Number.isFinite(temperature) ||
     moisture < 0 ||
     moisture > 100
   ) {
     result.textContent =
       "Enter valid moisture (0–100%) and temperature.";
     return;
   }

   const amount = moisture < 30 ? 30 : moisture < 45 ? 20 : 10;

   result.textContent =
     `💧 ${crop} demo irrigation estimate: ${amount} mm. ` +
     `Soil moisture: ${moisture}%, temperature: ${temperature}°C. ` +
     "Actual irrigation needs depend on soil, crop and weather conditions.";
 });


 // ==========================================
 // FERTILIZER - DEMO
 // ==========================================

 document.getElementById("fertBtn")?.addEventListener("click", () => {
   const result = document.getElementById("fertResult");
   if (!result) return;

   result.textContent =
     "🧪 Demo suggestion: check your soil test and crop requirements " +
     "before selecting fertilizer or application rates.";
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

 loadCropsFromBackend();
