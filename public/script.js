
/* =================================
   HEALTHCARE AI - JAVASCRIPT
================================= */

// Display messages safely
function showResult(elementId, message, type = "info") {

    const result = document.getElementById(elementId);

    result.textContent = message;

    result.style.padding = "12px";
    result.style.borderRadius = "8px";
    result.style.marginTop = "15px";

    if (type === "danger") {
        result.style.background = "#ffe8e8";
        result.style.color = "#b42318";
    }
    else if (type === "warning") {
        result.style.background = "#fff4db";
        result.style.color = "#925b00";
    }
    else {
        result.style.background = "#eaf3ff";
        result.style.color = "#1769d2";
    }
}


// Validate patient information
function getPatientInfo() {

    const name = document.getElementById("patientName").value.trim();

    const age = Number(document.getElementById("age").value);

    const timing = document.getElementById("timing").value;

    if (!name) {
        alert("Please enter patient name.");
        return null;
    }

    if (!Number.isInteger(age) || age < 1 || age > 120) {
        alert("Please enter a valid age.");
        return null;
    }

    if (!timing) {
        alert("Please select measurement timing.");
        return null;
    }

    return {
        name: name,
        age: age,
        timing: timing
    };
}


// =================================
// 1. BLOOD PRESSURE ANALYSIS
// =================================




function analyzeBP() {

    const patient = getPatientInfo();
    if (!patient) return;

    const sysInput = document.getElementById("systolic").value;
    const diaInput = document.getElementById("diastolic").value;

    const systolic = Number(sysInput);
    const diastolic = Number(diaInput);
    const age = Number(patient.age);

    const language =
        document.getElementById("languageSelect")?.value || "en";

    const messages = {

        en: {
            empty: "Please enter both BP readings.",
            invalid: "Invalid BP values. Please check again.",
            veryHigh: "VERY HIGH BP READING",
            age: "AGE-BASED BP ASSESSMENT REQUIRED",
            low: "LOW BP READING",
            high: "HIGH BP READING",
            above: "BP READING IS ABOVE THE USUAL RANGE",
            normal: "NORMAL BP READING",

            veryHighPoints: [
                "Seek immediate medical attention at the nearest hospital."
            ],
            agePoints: [
                "BP interpretation depends on age and height.",
                "Eat balanced meals and drink enough water.",
                "Ask a healthcare professional to check your reading."
            ],
            lowPoints: [
                "Drink enough water.",
                "Eat regular balanced meals.",
                "Avoid standing up suddenly.",
                "Consult a doctor if it continues or you feel dizzy."
            ],
            highPoints: [
                "Reduce excess salt in food.",
                "Eat fruits and vegetables.",
                "Continue regular physical activity if you feel well.",
                "Consult a doctor if repeated readings remain high."
            ],
            abovePoints: [
                "Choose balanced meals with less salt.",
                "Stay physically active if you feel well.",
                "Monitor your BP regularly.",
                "Discuss repeated readings with a doctor."
            ],
            normalPoints: [
                "Your BP reading is in the usual range.",
                "Continue eating healthy food.",
                "Drink enough water.",
                "Keep exercising regularly.",
                "Maintain good sleep habits."
            ]
        },

        mr: {
            empty: "कृपया रक्तदाबाच्या दोन्ही नोंदी भरा.",
            invalid: "रक्तदाबाची चुकीची मूल्ये आहेत. कृपया पुन्हा तपासा.",
            veryHigh: "रक्तदाब खूप जास्त आहे",
            age: "वयानुसार रक्तदाब तपासणी आवश्यक आहे",
            low: "रक्तदाब कमी आहे",
            high: "रक्तदाब जास्त आहे",
            above: "रक्तदाब नेहमीच्या मर्यादेपेक्षा जास्त आहे",
            normal: "रक्तदाब सामान्य मर्यादेत आहे",

            veryHighPoints: [
                "त्वरित जवळच्या रुग्णालयात वैद्यकीय मदत घ्या."
            ],
            agePoints: [
                "रक्तदाबाचे मूल्यांकन वय आणि उंचीवर अवलंबून असते.",
                "संतुलित आहार घ्या आणि पुरेसे पाणी प्या.",
                "आरोग्यतज्ज्ञांकडून रक्तदाब तपासून घ्या."
            ],
            lowPoints: [
                "पुरेसे पाणी प्या.",
                "नियमित संतुलित आहार घ्या.",
                "अचानक उभे राहणे टाळा.",
                "त्रास कायम राहिल्यास किंवा चक्कर आल्यास डॉक्टरांचा सल्ला घ्या."
            ],
            highPoints: [
                "जेवणातील अतिरिक्त मीठ कमी करा.",
                "फळे आणि भाज्या खा.",
                "तब्येत ठीक असल्यास नियमित शारीरिक हालचाल करा.",
                "वारंवार रक्तदाब जास्त आल्यास डॉक्टरांचा सल्ला घ्या."
            ],
            abovePoints: [
                "कमी मिठाचा संतुलित आहार निवडा.",
                "तब्येत ठीक असल्यास शारीरिक हालचाल करा.",
                "रक्तदाब नियमित तपासा.",
                "वारंवार अशी नोंद आल्यास डॉक्टरांशी चर्चा करा."
            ],
            normalPoints: [
                "तुमचा रक्तदाब सामान्य मर्यादेत आहे.",
                "पौष्टिक आहार सुरू ठेवा.",
                "पुरेसे पाणी प्या.",
                "नियमित व्यायाम करा.",
                "पुरेशी झोप घ्या."
            ]
        },

        hi: {
            empty: "कृपया रक्तचाप की दोनों रीडिंग दर्ज करें।",
            invalid: "रक्तचाप के मान गलत हैं। कृपया दोबारा जांचें।",
            veryHigh: "रक्तचाप बहुत अधिक है",
            age: "उम्र के अनुसार रक्तचाप का मूल्यांकन आवश्यक है",
            low: "रक्तचाप कम है",
            high: "रक्तचाप अधिक है",
            above: "रक्तचाप सामान्य सीमा से ऊपर है",
            normal: "रक्तचाप सामान्य सीमा में है",

            veryHighPoints: [
                "तुरंत नजदीकी अस्पताल में चिकित्सा सहायता लें।"
            ],
            agePoints: [
                "रक्तचाप का मूल्यांकन उम्र और लंबाई पर निर्भर करता है।",
                "संतुलित भोजन करें और पर्याप्त पानी पिएं।",
                "स्वास्थ्य विशेषज्ञ से अपनी रीडिंग की जांच करवाएं।"
            ],
            lowPoints: [
                "पर्याप्त पानी पिएं।",
                "नियमित संतुलित भोजन करें।",
                "अचानक खड़े होने से बचें।",
                "समस्या बनी रहे या चक्कर आए तो डॉक्टर से सलाह लें।"
            ],
            highPoints: [
                "भोजन में अतिरिक्त नमक कम करें।",
                "फल और सब्जियां खाएं।",
                "तबीयत ठीक होने पर नियमित शारीरिक गतिविधि करें।",
                "बार-बार रीडिंग अधिक आने पर डॉक्टर से सलाह लें।"
            ],
            abovePoints: [
                "कम नमक वाला संतुलित भोजन चुनें।",
                "तबीयत ठीक होने पर शारीरिक गतिविधि करें।",
                "रक्तचाप की नियमित जांच करें।",
                "बार-बार ऐसी रीडिंग आने पर डॉक्टर से चर्चा करें।"
            ],
            normalPoints: [
                "आपका रक्तचाप सामान्य सीमा में है।",
                "स्वस्थ भोजन जारी रखें।",
                "पर्याप्त पानी पिएं।",
                "नियमित व्यायाम करें।",
                "अच्छी नींद लें।"
            ]
        }

    };

    const t = messages[language] || messages.en;

    if (sysInput === "" || diaInput === "") {
        showResult("bp-result", t.empty, "warning");
        return;
    }

    if (
        !Number.isFinite(systolic) ||
        !Number.isFinite(diastolic) ||
        systolic < 40 || systolic > 300 ||
        diastolic < 20 || diastolic > 200 ||
        systolic <= diastolic
    ) {
        showResult("bp-result", t.invalid, "danger");
        return;
    }

    let result = "";
    let points = [];
    let status = "info";

    if (systolic >= 180 || diastolic >= 120) {

        result = t.veryHigh;
        points = t.veryHighPoints;
        status = "danger";

    } else if (age < 18) {

        result = t.age;
        points = t.agePoints;
        status = "warning";

    } else if (systolic < 90 || diastolic < 60) {

        result = t.low;
        points = t.lowPoints;
        status = "warning";

    } else if (systolic >= 140 || diastolic >= 90) {

        result = t.high;
        points = t.highPoints;
        status = "warning";

    } else if (systolic >= 130 || diastolic >= 85) {

        result = t.above;
        points = t.abovePoints;
        status = "info";

    } else {

        result = t.normal;
        points = t.normalPoints;
        status = "success";
    }

    const message =
        result + "\n\n" +
        points.map(point => "• " + point).join("\n");

    showResult("bp-result", message, status);
}


// =================================
// 2. OXYGEN LEVEL ANALYSIS
// =================================



function analyzeOxygen() {

    const patient = getPatientInfo();
    if (!patient) return;

    const oxygenInput = document.getElementById("oxygen").value;
    const oxygen = Number(oxygenInput);

    const language =
        document.getElementById("languageSelect")?.value || "en";

    const messages = {

        en: {
            empty: "Please enter your oxygen level.",
            invalid: "Invalid oxygen reading. Please enter a value between 1 and 100.",

            veryLow: "VERY LOW OXYGEN LEVEL",
            low: "LOW OXYGEN LEVEL",
            normal: "NORMAL OXYGEN LEVEL",

            veryLowPoints: [
                "Your oxygen level is very low.",
                "Seek immediate medical attention at the nearest hospital."
            ],

            lowPoints: [
                "Your oxygen level is below the usual range.",
                "Sit and rest.",
                "Recheck the reading carefully.",
                "Inform an adult and contact a healthcare professional promptly."
            ],

            normalPoints: [
                "Your oxygen level is in the usual range.",
                "Continue eating healthy food.",
                "Drink enough water.",
                "Stay physically active."
            ]
        },

        mr: {
            empty: "कृपया तुमची ऑक्सिजन पातळी भरा.",
            invalid: "ऑक्सिजनची चुकीची नोंद आहे. कृपया 1 ते 100 मधील मूल्य भरा.",

            veryLow: "ऑक्सिजनची पातळी खूप कमी आहे",
            low: "ऑक्सिजनची पातळी कमी आहे",
            normal: "ऑक्सिजनची पातळी सामान्य आहे",

            veryLowPoints: [
                "तुमची ऑक्सिजन पातळी खूप कमी आहे.",
                "त्वरित जवळच्या रुग्णालयात वैद्यकीय मदत घ्या."
            ],

            lowPoints: [
                "तुमची ऑक्सिजन पातळी नेहमीच्या मर्यादेपेक्षा कमी आहे.",
                "बसून विश्रांती घ्या.",
                "रीडिंग पुन्हा काळजीपूर्वक तपासा.",
                "एखाद्या प्रौढ व्यक्तीला सांगा आणि आरोग्यतज्ज्ञांशी त्वरित संपर्क साधा."
            ],

            normalPoints: [
                "तुमची ऑक्सिजन पातळी सामान्य मर्यादेत आहे.",
                "पौष्टिक आहार सुरू ठेवा.",
                "पुरेसे पाणी प्या.",
                "नियमित शारीरिक हालचाल करा."
            ]
        },

        hi: {
            empty: "कृपया अपना ऑक्सीजन स्तर दर्ज करें।",
            invalid: "ऑक्सीजन रीडिंग गलत है। कृपया 1 से 100 के बीच का मान दर्ज करें।",

            veryLow: "ऑक्सीजन स्तर बहुत कम है",
            low: "ऑक्सीजन स्तर कम है",
            normal: "ऑक्सीजन स्तर सामान्य है",

            veryLowPoints: [
                "आपका ऑक्सीजन स्तर बहुत कम है।",
                "तुरंत नजदीकी अस्पताल में चिकित्सा सहायता लें।"
            ],

            lowPoints: [
                "आपका ऑक्सीजन स्तर सामान्य सीमा से कम है।",
                "बैठकर आराम करें।",
                "रीडिंग को दोबारा ध्यान से जांचें।",
                "किसी वयस्क को बताएं और स्वास्थ्य विशेषज्ञ से तुरंत संपर्क करें।"
            ],

            normalPoints: [
                "आपका ऑक्सीजन स्तर सामान्य सीमा में है।",
                "स्वस्थ भोजन जारी रखें।",
                "पर्याप्त पानी पिएं।",
                "नियमित शारीरिक गतिविधि करें।"
            ]
        }

    };

    const t = messages[language] || messages.en;

    if (oxygenInput === "") {
        showResult("oxygen-result", t.empty, "warning");
        return;
    }

    if (!Number.isFinite(oxygen) || oxygen < 1 || oxygen > 100) {
        showResult("oxygen-result", t.invalid, "danger");
        return;
    }

    let result = "";
    let points = [];
    let status = "info";

    if (oxygen <= 92) {

        result = t.veryLow;
        points = t.veryLowPoints;
        status = "danger";

    } else if (oxygen <= 94) {

        result = t.low;
        points = t.lowPoints;
        status = "warning";

    } else {

        result = t.normal;
        points = t.normalPoints;
        status = "success";
    }

    const message =
        result + "\n\n" +
        points.map(point => "• " + point).join("\n");

    showResult("oxygen-result", message, status);
}

// =================================
// 3. HEART RATE ANALYSIS
// =================================



function analyzeHeartRate() {

    const patient = getPatientInfo();
    if (!patient) return;

    const heartInput = document.getElementById("heartRate").value;
    const heartRate = Number(heartInput);
    const age = Number(patient.age);

    const language =
        document.getElementById("languageSelect")?.value || "en";

    const messages = {

        en: {
            empty: "Please enter your heart rate.",
            invalid: "Invalid heart rate. Please check your reading.",

            age: "AGE-BASED HEART RATE ASSESSMENT REQUIRED",
            high: "HIGH HEART RATE",
            low: "LOW HEART RATE",
            normal: "NORMAL HEART RATE",

            agePoints: [
                "Heart rate varies with age and activity.",
                "Rest quietly and recheck your reading.",
                "Eat balanced meals and drink enough water.",
                "Ask a healthcare professional if the reading remains unusual."
            ],

            highPoints: [
                "Your resting heart rate is higher than the usual adult range.",
                "Sit and rest for a few minutes.",
                "Drink enough water.",
                "Avoid energy drinks and excess caffeine.",
                "Consult a doctor if it remains high."
            ],

            lowPoints: [
                "Your heart rate is below the usual adult resting range.",
                "Rest and monitor your reading.",
                "Eat balanced meals.",
                "Consult a doctor if you feel dizzy or weak."
            ],

            normalPoints: [
                "Your heart rate is in the usual adult resting range.",
                "Continue eating healthy food.",
                "Drink enough water.",
                "Continue regular physical activity.",
                "Maintain good sleep habits."
            ]
        },

        mr: {
            empty: "कृपया तुमच्या हृदयाच्या ठोक्यांची माहिती भरा.",
            invalid: "हृदयाच्या ठोक्यांची चुकीची नोंद आहे. कृपया पुन्हा तपासा.",

            age: "वयानुसार हृदयाच्या ठोक्यांचे मूल्यांकन आवश्यक आहे",
            high: "हृदयाचे ठोके जास्त आहेत",
            low: "हृदयाचे ठोके कमी आहेत",
            normal: "हृदयाचे ठोके सामान्य आहेत",

            agePoints: [
                "हृदयाच्या ठोक्यांचा वेग वय आणि शारीरिक हालचालींनुसार बदलतो.",
                "शांतपणे विश्रांती घ्या आणि पुन्हा तपासा.",
                "संतुलित आहार घ्या आणि पुरेसे पाणी प्या.",
                "नोंद असामान्य राहिल्यास आरोग्यतज्ज्ञांचा सल्ला घ्या."
            ],

            highPoints: [
                "विश्रांतीच्या वेळी हृदयाचे ठोके सामान्य प्रौढ मर्यादेपेक्षा जास्त आहेत.",
                "काही मिनिटे बसून विश्रांती घ्या.",
                "पुरेसे पाणी प्या.",
                "एनर्जी ड्रिंक्स आणि जास्त कॅफीन टाळा.",
                "ठोके जास्तच राहिल्यास डॉक्टरांचा सल्ला घ्या."
            ],

            lowPoints: [
                "विश्रांतीच्या वेळी हृदयाचे ठोके सामान्य प्रौढ मर्यादेपेक्षा कमी आहेत.",
                "विश्रांती घ्या आणि पुन्हा तपासा.",
                "संतुलित आहार घ्या.",
                "चक्कर किंवा अशक्तपणा जाणवल्यास डॉक्टरांचा सल्ला घ्या."
            ],

            normalPoints: [
                "हृदयाचे ठोके सामान्य प्रौढ विश्रांतीच्या मर्यादेत आहेत.",
                "पौष्टिक आहार सुरू ठेवा.",
                "पुरेसे पाणी प्या.",
                "नियमित शारीरिक हालचाल करा.",
                "पुरेशी झोप घ्या."
            ]
        },

        hi: {
            empty: "कृपया अपनी हृदय गति दर्ज करें।",
            invalid: "हृदय गति की रीडिंग गलत है। कृपया दोबारा जांचें।",

            age: "उम्र के अनुसार हृदय गति का मूल्यांकन आवश्यक है",
            high: "हृदय गति अधिक है",
            low: "हृदय गति कम है",
            normal: "हृदय गति सामान्य है",

            agePoints: [
                "हृदय गति उम्र और शारीरिक गतिविधि के अनुसार बदलती है।",
                "शांत होकर आराम करें और दोबारा जांचें।",
                "संतुलित भोजन करें और पर्याप्त पानी पिएं।",
                "रीडिंग असामान्य बनी रहे तो स्वास्थ्य विशेषज्ञ से सलाह लें।"
            ],

            highPoints: [
                "आराम के समय आपकी हृदय गति सामान्य वयस्क सीमा से अधिक है।",
                "कुछ मिनट बैठकर आराम करें।",
                "पर्याप्त पानी पिएं।",
                "एनर्जी ड्रिंक और अधिक कैफीन से बचें।",
                "हृदय गति अधिक बनी रहे तो डॉक्टर से सलाह लें।"
            ],

            lowPoints: [
                "आराम के समय आपकी हृदय गति सामान्य वयस्क सीमा से कम है।",
                "आराम करें और दोबारा जांचें।",
                "संतुलित भोजन करें।",
                "चक्कर या कमजोरी महसूस होने पर डॉक्टर से सलाह लें।"
            ],

            normalPoints: [
                "आपकी हृदय गति सामान्य वयस्क आराम की सीमा में है।",
                "स्वस्थ भोजन जारी रखें।",
                "पर्याप्त पानी पिएं।",
                "नियमित शारीरिक गतिविधि करें।",
                "अच्छी नींद लें।"
            ]
        }

    };

    const t = messages[language] || messages.en;

    if (heartInput === "") {
        showResult("heart-result", t.empty, "warning");
        return;
    }

    if (!Number.isFinite(heartRate) || heartRate < 20 || heartRate > 250) {
        showResult("heart-result", t.invalid, "danger");
        return;
    }

    let result = "";
    let points = [];
    let status = "info";

    if (age < 18) {

        result = t.age;
        points = t.agePoints;
        status = "warning";

    } else if (heartRate > 100) {

        result = t.high;
        points = t.highPoints;
        status = "warning";

    } else if (heartRate < 60) {

        result = t.low;
        points = t.lowPoints;
        status = "warning";

    } else {

        result = t.normal;
        points = t.normalPoints;
        status = "success";
    }

    const message =
        result + "\n\n" +
        points.map(point => "• " + point).join("\n");

    showResult("heart-result", message, status);
}


// ======================================
// STEP 7 - HEALTH RECORD MANAGEMENT
// ======================================

// Save Health Record
function saveHealthRecord() {

    const name = document.getElementById("patientName").value.trim();
    const age = Number(document.getElementById("age").value);
    const timing = document.getElementById("timing").value;

    const systolic = Number(document.getElementById("systolic").value);
    const diastolic = Number(document.getElementById("diastolic").value);
    const oxygen = Number(document.getElementById("oxygen").value);
    const heartRate = Number(document.getElementById("heartRate").value);

    // Validate inputs
    if (
        !name ||
        !timing ||
        !document.getElementById("age").value ||
        !document.getElementById("systolic").value ||
        !document.getElementById("diastolic").value ||
        !document.getElementById("oxygen").value ||
        !document.getElementById("heartRate").value
    ) {
        alert("Please fill all patient information and health readings.");
        return;
    }

    if (
        age < 1 || age > 120 ||
        systolic < 1 || diastolic < 1 ||
        oxygen < 1 || oxygen > 100 ||
        heartRate < 1
    ) {
        alert("Please enter valid values.");
        return;
    }

    // Create record
    const record = {
        name: name,
        age: age,
        timing: timing,
        systolic: systolic,
        diastolic: diastolic,
        oxygen: oxygen,
        heartRate: heartRate,
        date: new Date().toLocaleString()
    };

    try {
        let history = JSON.parse(
            localStorage.getItem("healthRecords") || "[]"
        );

        if (!Array.isArray(history)) {
            history = [];
        }

        history.push(record);

        localStorage.setItem(
            "healthRecords",
            JSON.stringify(history)
        );

        alert("Health Record Saved Successfully!");

        displayHealthHistory();
        generateHealthReport();
        updateHealthCharts();

    } catch (error) {
        console.error("Save error:", error);
        alert("Unable to save record. Please check browser storage.");
    }
}


// Display Health History

function displayHealthHistory() {

    const tableBody = document.getElementById("historyTableBody");

    if (!tableBody) {
        console.error("History table not found!");
        return;
    }

    let history = [];

    try {
        history = JSON.parse(
            localStorage.getItem("healthRecords") || "[]"
        );
    } catch (error) {
        console.error("History loading error:", error);
    }

    const language =
        document.getElementById("languageSelect")?.value || "en";

    const tableTranslations = {

        en: {
            noRecords: "No saved records yet."
        },

        mr: {
            noRecords: "अद्याप कोणतीही नोंद जतन केलेली नाही."
        },

        hi: {
            noRecords: "अभी तक कोई रिकॉर्ड सेव नहीं किया गया है।"
        }

    };

    const t = tableTranslations[language] || tableTranslations.en;

    tableBody.replaceChildren();

    if (history.length === 0) {

        const row = tableBody.insertRow();
        const cell = row.insertCell();

        cell.colSpan = 6;
        cell.textContent = t.noRecords;

        return;
    }

    history.forEach(function(record) {

        const row = tableBody.insertRow();

        const values = [
            record.date,
            record.name,
            record.age,
            record.systolic + "/" + record.diastolic,
            record.oxygen + "%",
            record.heartRate + " BPM"
        ];

        values.forEach(function(value) {

            const cell = row.insertCell();
            cell.textContent = value;

        });

    });
}




// Delete Health History
function deleteHealthHistory() {

    const confirmDelete = confirm(
        "Are you sure you want to clear all health records?"
    );

    if (!confirmDelete) {
        return;
    }

    localStorage.removeItem("healthRecords");

    displayHealthHistory();
    generateHealthReport();
    updateHealthCharts();

    alert("Health History Cleared Successfully!");
}



// Load saved records when page opens
displayHealthHistory();

console.log("Health Record System Loaded Successfully!");

/* =====================================
   STEP 8 - HEALTHCARE AI CHATBOT
===================================== */

// Send chat message


async function sendMessage() {

    const input = document.getElementById("userMessage");
    const message = input.value.trim();

    if (message === "") {
        alert("Please enter a message!");
        return;
    }

    addChatMessage(message, "user");
    input.value = "";

    // Keep emergency guidance available locally
    const emergencyWords = [
        "chest pain",
        "can't breathe",
        "cannot breathe",
        "severe breathlessness",
        "fainting",
        "छाती में दर्द",
        "सांस नहीं",
        "छातीत दुखणे",
        "श्वास घेता येत नाही"
    ];

    const isEmergency = emergencyWords.some(word =>
        message.toLowerCase().includes(word)
    );

    if (isEmergency) {
        const reply = getHealthResponse(message);
        addChatMessage(reply, "bot");
        speakAssistantResponse(reply);
        return;
    }

    try {

        const language =
            document.getElementById("languageSelect")?.value || "en";

        const response = await fetch(
            "http://localhost:5000/api/chat",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    message: message,
                    language: language
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Backend error");
        }

        addChatMessage(data.reply, "bot");
        speakAssistantResponse(data.reply);

    } catch (error) {

        console.error("Chatbot error:", error);

        const reply =
            "Unable to connect to the backend. Please try again.";

        addChatMessage(reply, "bot");

    }
}




// Display messages
function addChatMessage(message, sender) {

    const chatMessages = document.getElementById("chatMessages");

    const messageDiv = document.createElement("div");

    messageDiv.className =
        sender === "user" ? "user-message" : "bot-message";

    messageDiv.textContent = message;

    chatMessages.appendChild(messageDiv);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}


// Generate health-related responses

function getHealthResponse(message) {

    const text = message.toLowerCase();

    const language =
        document.getElementById("languageSelect")?.value || "en";

    const responses = {

        en: {
            emergency: "This may be a medical emergency. Please contact emergency medical services immediately. In India, call 112.",
            bp: "Blood pressure measures the force of blood against artery walls. It has two numbers: systolic and diastolic. One reading alone cannot diagnose a condition.",
            oxygen: "SpO2 measures the percentage of oxygen carried by your blood. A reading of 90% or below needs emergency medical attention.",
            heart: "Heart rate means the number of heartbeats per minute (BPM). It can vary with age, activity and emotions.",
            healthy: "Maintain regular sleep, eat a balanced diet, stay hydrated and participate in age-appropriate physical activity.",
            diet: "A balanced diet includes fruits, vegetables, whole grains, protein sources and adequate water.",
            exercise: "Regular, age-appropriate physical activity supports overall health. Seek medical guidance if your health readings are concerning.",
            greeting: "Hello! Welcome to HealthCare AI. 💙 Ask me about blood pressure, oxygen, heart rate, diet and wellness.",
            default: "I can help with general information about blood pressure, oxygen levels, heart rate, diet and wellness. Please ask a health-related question."
        },

        mr: {
            emergency: "ही वैद्यकीय आपत्कालीन परिस्थिती असू शकते. कृपया त्वरित वैद्यकीय मदत घ्या. भारतात 112 वर कॉल करा.",
            bp: "रक्तदाब म्हणजे रक्तवाहिन्यांच्या भिंतींवर रक्ताने टाकलेला दाब. यामध्ये सिस्टोलिक आणि डायस्टोलिक असे दोन आकडे असतात. एका रीडिंगवरून आजाराचे निदान करता येत नाही.",
            oxygen: "SpO2 म्हणजे रक्तामध्ये वाहून नेल्या जाणाऱ्या ऑक्सिजनची टक्केवारी. 90% किंवा त्यापेक्षा कमी रीडिंग असल्यास तातडीने वैद्यकीय मदत घ्या.",
            heart: "हार्ट रेट म्हणजे एका मिनिटात होणाऱ्या हृदयाच्या ठोक्यांची संख्या. वय, हालचाल आणि भावनांनुसार ती बदलू शकते.",
            healthy: "नियमित झोप घ्या, संतुलित आहार घ्या, पुरेसे पाणी प्या आणि वयानुसार योग्य शारीरिक हालचाल करा.",
            diet: "संतुलित आहारामध्ये फळे, भाज्या, संपूर्ण धान्य, प्रथिने आणि पुरेसे पाणी यांचा समावेश असतो.",
            exercise: "नियमित आणि वयानुसार योग्य शारीरिक हालचाल आरोग्यासाठी फायदेशीर असते. रीडिंग चिंताजनक असल्यास डॉक्टरांचा सल्ला घ्या.",
            greeting: "नमस्कार! HealthCare AI मध्ये तुमचे स्वागत आहे. 💙 तुम्ही मला रक्तदाब, ऑक्सिजन, हार्ट रेट, आहार आणि आरोग्याबद्दल विचारू शकता.",
            default: "मी तुम्हाला रक्तदाब, ऑक्सिजन, हार्ट रेट, आहार आणि आरोग्याबद्दल सामान्य माहिती देऊ शकतो. कृपया आरोग्याशी संबंधित प्रश्न विचारा."
        },

        hi: {
            emergency: "यह मेडिकल इमरजेंसी हो सकती है। कृपया तुरंत चिकित्सा सहायता लें। भारत में 112 पर कॉल करें।",
            bp: "ब्लड प्रेशर का मतलब है धमनियों की दीवारों पर खून का दबाव। इसमें सिस्टोलिक और डायस्टोलिक दो नंबर होते हैं। केवल एक रीडिंग से बीमारी का पता नहीं लगाया जा सकता।",
            oxygen: "SpO2 का मतलब है आपके खून में ऑक्सीजन का प्रतिशत। 90% या उससे कम रीडिंग होने पर तुरंत चिकित्सा सहायता लें।",
            heart: "हार्ट रेट का मतलब है एक मिनट में दिल की धड़कनों की संख्या। यह उम्र, गतिविधि और भावनाओं के अनुसार बदल सकती है।",
            healthy: "नियमित नींद लें, संतुलित भोजन करें, पर्याप्त पानी पिएँ और उम्र के अनुसार शारीरिक गतिविधि करें।",
            diet: "संतुलित आहार में फल, सब्जियाँ, साबुत अनाज, प्रोटीन और पर्याप्त पानी शामिल होते हैं।",
            exercise: "नियमित और उम्र के अनुसार शारीरिक गतिविधि स्वास्थ्य के लिए अच्छी होती है। रीडिंग चिंताजनक होने पर डॉक्टर से सलाह लें।",
            greeting: "नमस्ते! HealthCare AI में आपका स्वागत है। 💙 आप मुझसे ब्लड प्रेशर, ऑक्सीजन, हार्ट रेट, भोजन और स्वास्थ्य के बारे में पूछ सकते हैं।",
            default: "मैं आपको ब्लड प्रेशर, ऑक्सीजन, हार्ट रेट, भोजन और स्वास्थ्य के बारे में सामान्य जानकारी दे सकता हूँ। कृपया स्वास्थ्य से जुड़ा सवाल पूछें।"
        }
    };

    const r = responses[language] || responses.en;

    // Emergency
    
    // Emergency
    if (
        text.includes("chest pain") ||
        text.includes("can't breathe") ||
        text.includes("cannot breathe") ||
        text.includes("severe breathlessness") ||
        text.includes("fainting") ||
        text.includes("छाती में दर्द") ||
        text.includes("सांस नहीं") ||
        text.includes("छातीत दुखणे") ||
        text.includes("श्वास घेता येत नाही")
    ) return r.emergency;

    // Blood pressure
    if (
        text.includes("blood pressure") ||
        text.includes("bp") ||
        text.includes("रक्तदाब") ||
        text.includes("ब्लड प्रेशर")
    ) return r.bp;

    // Oxygen
    if (
        text.includes("oxygen") ||
        text.includes("spo2") ||
        text.includes("ऑक्सीजन") ||
        text.includes("ऑक्सिजन")
    ) return r.oxygen;

    // Heart rate
    if (
        text.includes("heart rate") ||
        text.includes("heartbeat") ||
        text.includes("bpm") ||
        text.includes("हृदय गति") ||
        text.includes("दिल की धड़कन") ||
        text.includes("हृदयाचे ठोके") ||
        text.includes("हार्ट रेट")
    ) return r.heart;

    // Healthy lifestyle
    if (
        text.includes("healthy") ||
        text.includes("health tips") ||
        text.includes("fitness") ||
        text.includes("स्वास्थ्य") ||
        text.includes("आरोग्य")
    ) return r.healthy;

    // Diet
    if (
        text.includes("diet") ||
        text.includes("food") ||
        text.includes("आहार") ||
        text.includes("भोजन")
    ) return r.diet;

    // Exercise
    if (
        text.includes("exercise") ||
        text.includes("workout") ||
        text.includes("व्यायाम") ||
        text.includes("कसरत")
    ) return r.exercise;

    // Greeting
    if (
        text.includes("hello") ||
        text.includes("hi") ||
        text.includes("hey") ||
        text.includes("नमस्ते") ||
        text.includes("नमस्कार")
    ) return r.greeting;

    return r.default;

    // Blood pressure
    if (text.includes("blood pressure") || text.includes("bp"))
        return r.bp;

    // Oxygen
    if (text.includes("oxygen") || text.includes("spo2"))
        return r.oxygen;

    // Heart rate
    if (
        text.includes("heart rate") ||
        text.includes("heartbeat") ||
        text.includes("bpm")
    ) return r.heart;

    // Healthy lifestyle
    if (
        text.includes("healthy") ||
        text.includes("health tips") ||
        text.includes("fitness")
    ) return r.healthy;

    // Diet
    if (text.includes("diet") || text.includes("food"))
        return r.diet;

    // Exercise
    if (text.includes("exercise") || text.includes("workout"))
        return r.exercise;

    // Greeting
    if (
        text.includes("hello") ||
        text.includes("hi") ||
        text.includes("hey")
    ) return r.greeting;

    return r.default;
}


// Enter key support
document.addEventListener("DOMContentLoaded", function () {

    const input = document.getElementById("userMessage");

    if (input) {
        input.addEventListener("keydown", function (event) {

            if (event.key === "Enter") {
                sendMessage();
            }

        });
    }

});

console.log("HealthCare AI Chatbot Loaded Successfully!");

/* =================================
   STEP 9 - HEALTH REPORT SYSTEM
================================= */


function generateHealthReport() {

    const totalElement = document.getElementById("totalRecords");

    if (!totalElement) return;

    try {

        const records = JSON.parse(
            localStorage.getItem("healthRecords") || "[]"
        );

        if (!Array.isArray(records)) {
            throw new Error("Invalid records");
        }

        const language =
            document.getElementById("languageSelect")?.value || "en";

        const labels = {

            en: {
                patient: "Patient",
                age: "Age",
                years: "years",
                timing: "Timing",
                date: "Date"
            },

            mr: {
                patient: "रुग्ण",
                age: "वय",
                years: "वर्षे",
                timing: "वेळ",
                date: "दिनांक"
            },

            hi: {
                patient: "मरीज",
                age: "उम्र",
                years: "वर्ष",
                timing: "समय",
                date: "तारीख"
            }

        };

        const t = labels[language] || labels.en;

        totalElement.textContent = records.length;

        if (records.length === 0) {

            document.getElementById("reportBP").textContent = "--";
            document.getElementById("reportOxygen").textContent = "--";
            document.getElementById("reportHeart").textContent = "--";

            document.getElementById("reportPatient").textContent =
                t.patient + ": --";

            document.getElementById("reportAge").textContent =
                t.age + ": --";

            document.getElementById("reportTiming").textContent =
                t.timing + ": --";

            document.getElementById("reportDate").textContent =
                t.date + ": --";

            return;
        }

        const latest = records[records.length - 1];

        document.getElementById("reportBP").textContent =
            latest.systolic + "/" + latest.diastolic;

        document.getElementById("reportOxygen").textContent =
            latest.oxygen + "%";

        document.getElementById("reportHeart").textContent =
            latest.heartRate + " BPM";

        document.getElementById("reportPatient").textContent =
            t.patient + ": " + latest.name;

        document.getElementById("reportAge").textContent =
            t.age + ": " + latest.age + " " + t.years;

        document.getElementById("reportTiming").textContent =
            t.timing + ": " + latest.timing;

        document.getElementById("reportDate").textContent =
            t.date + ": " + latest.date;

    } catch (error) {

        console.error("Report error:", error);

        alert("Unable to generate health report.");

    }
}



// Update report after page loads
generateHealthReport();
console.log("HealthCare AI JavaScript Loaded!");
console.log("BP Function:", typeof analyzeBP);
console.log("Oxygen Function:", typeof analyzeOxygen);
console.log("Heart Function:", typeof analyzeHeartRate);

/* =================================
   STEP 4 - HEALTH PROGRESS CHARTS
================================= */

let bpChartInstance = null;
let oxygenChartInstance = null;
let heartChartInstance = null;

function updateHealthCharts() {

   
const allRecords = JSON.parse(
    localStorage.getItem("healthRecords") || "[]"
);

const filterValue = document.getElementById("chartFilter")?.value || "all";

const today = new Date();

function getRecordDate(dateString) {
    let date = new Date(dateString);

    // Handle Indian date format: DD/MM/YYYY
    if (Number.isNaN(date.getTime())) {
        const datePart = dateString.split(",")[0];
        const parts = datePart.split("/");

        if (parts.length === 3) {
            date = new Date(
                Number(parts[2]),
                Number(parts[1]) - 1,
                Number(parts[0])
            );
        }
    }

    return date;
}

const records = allRecords.filter(record => {

    if (filterValue === "all") return true;

    const recordDate = getRecordDate(record.date);

    if (Number.isNaN(recordDate.getTime())) return false;

    const days = Number(filterValue);

    const difference = today - recordDate;

    return difference >= 0 &&
           difference <= days * 24 * 60 * 60 * 1000;
});

const labels = records.map(record => record.date);


    // BLOOD PRESSURE CHART
    const bpCanvas = document.getElementById("bpChart");

    if (bpCanvas) {
        if (bpChartInstance) bpChartInstance.destroy();

        bpChartInstance = new Chart(bpCanvas, {
            type: "line",
            data: {
                labels: labels,
                datasets: [
                    {
                        label: "Systolic BP",
                        data: records.map(r => Number(r.systolic)),
                        borderColor: "#1976d2",
                        tension: 0.3
                    },
                    {
                        label: "Diastolic BP",
                        data: records.map(r => Number(r.diastolic)),
                        borderColor: "#e53935",
                        tension: 0.3
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });
    }

    // OXYGEN CHART
    const oxygenCanvas = document.getElementById("oxygenChart");

    if (oxygenCanvas) {
        if (oxygenChartInstance) oxygenChartInstance.destroy();

        oxygenChartInstance = new Chart(oxygenCanvas, {
            type: "line",
            data: {
                labels: labels,
                datasets: [{
                    label: "Oxygen Level (%)",
                    data: records.map(r => Number(r.oxygen)),
                    borderColor: "#2eaf75",
                    tension: 0.3
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });
    }

    // HEART RATE CHART
    const heartCanvas = document.getElementById("heartChart");

    if (heartCanvas) {
        if (heartChartInstance) heartChartInstance.destroy();

        heartChartInstance = new Chart(heartCanvas, {
            type: "line",
            data: {
                labels: labels,
                datasets: [{
                    label: "Heart Rate (BPM)",
                    data: records.map(r => Number(r.heartRate)),
                    borderColor: "#ff9800",
                    tension: 0.3
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });
    }
}

// LOAD CHARTS WHEN PAGE OPENS
updateHealthCharts();

/* =================================
   HEALTH REPORT PDF DOWNLOAD
================================= */

function downloadHealthPDF() {

    const records = JSON.parse(
        localStorage.getItem("healthRecords") || "[]"
    );

    if (records.length === 0) {
        alert("No health records available to download!");
        return;
    }

    if (!window.jspdf) {
        alert("PDF library not loaded. Please check your internet connection.");
        return;
    }

    const { jsPDF } = window.jspdf;

    const doc = new jsPDF();

    const patient = records[records.length - 1];

    // HEADER
    doc.setFillColor(25, 118, 210);
    doc.rect(0, 0, 210, 35, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(20);
    doc.text("HealthCare AI", 15, 16);

    doc.setFontSize(11);
    doc.text("Patient Health Report", 15, 25);

    // PATIENT DETAILS
    doc.setTextColor(40, 40, 40);
    doc.setFontSize(14);
    doc.text("Patient Details", 15, 50);

    doc.setFontSize(11);
    doc.text("Name: " + patient.name, 15, 62);
    doc.text("Age: " + patient.age, 15, 72);

    // HEALTH READINGS
    doc.setFontSize(14);
    doc.text("Latest Health Readings", 15, 92);

    doc.setFontSize(11);

    doc.text("Blood Pressure: " + patient.systolic +
        " / " + patient.diastolic + " mmHg", 15, 105);

    doc.text("Oxygen Level: " + patient.oxygen + "%", 15, 115);

    doc.text("Heart Rate: " + patient.heartRate + " BPM", 15, 125);

    doc.text("Measurement Time: " + patient.timing, 15, 135);

    doc.text("Record Date: " + patient.date, 15, 145);

    // HISTORY
    doc.setFontSize(14);
    doc.text("Saved Health Records", 15, 165);

    let y = 178;

    doc.setFontSize(9);

    records.forEach((record, index) => {

        if (y > 270) {
            doc.addPage();
            y = 20;
        }

        doc.text(
            `${index + 1}. ${record.date} | BP: ${record.systolic}/${record.diastolic} | Oxygen: ${record.oxygen}% | Heart Rate: ${record.heartRate} BPM`,
            15,
            y
        );

        y += 10;

    });

    // FOOTER
    doc.setFontSize(9);
    doc.setTextColor(100, 100, 100);

    doc.text(
        "General health information only. Not a medical diagnosis.",
        15,
        285
    );

    doc.save("HealthCare_AI_Report.pdf");

    alert("Your Health Report PDF has been downloaded successfully!");
}

/* =================================
   MULTI-LANGUAGE SYSTEM
================================= */



const translations = {

    en: {
        dashboardTitle: "Health Dashboard",
        dashboardSubtitle: "Monitor your health with intelligent insights.",
        menuDashboard: "Dashboard",
        menuMonitoring: "Health Monitoring",
        menuAssistant: "AI Assistant",
        menuHistory: "Health History",
        menuReports: "Reports",
        sidebarTagline: "Healthcare made smarter.",

        monitoringTitle: "Health Monitoring",
        monitoringDescription: "Enter your latest health readings.",
        bpTitle: "Blood Pressure",
        bpDescription: "Enter your BP readings.",
        systolicLabel: "Systolic (mmHg)",
        diastolicLabel: "Diastolic (mmHg)",
        example120: "Example: 120",
        example80: "Example: 80",
        analyzeBP: "Analyze BP",

        oxygenTitle: "Oxygen Level",
        oxygenDescription: "Enter your oxygen saturation.",
        oxygenLabel: "SpO₂ (%)",
        example98: "Example: 98",
        analyzeOxygen: "Analyze Oxygen",

        heartTitle: "Heart Rate",
        heartDescription: "Enter your heart rate.",
        heartLabel: "Heart Rate (BPM)",
        example75: "Example: 75",
        analyzeHeart: "Analyze Heart Rate",

        saveRecord: "Save Health Record",
        saveDescription: "Save your completed health readings for future reference.",

        historyTitle: "Health History",
        historySubtitle: "Your previously saved health readings.",
        clearHistory: "Clear History",
        dateTime: "Date & Time",
        patient: "Patient",
        age: "Age",
        bp: "BP",
        spo2: "SpO₂",
        heartRate: "Heart Rate",
        noRecords: "No saved records yet.",


reportsTitle: "📊 Health Reports",
reportsSubtitle: "Your latest health information at a glance.",
refreshReport: "🔄 Refresh Report",
totalRecordsTitle: "Total Records",
latestBP: "Latest Blood Pressure",
latestOxygen: "Latest Oxygen",
latestHeart: "Latest Heart Rate",
latestDetails: "Latest Measurement Details",
reportDisclaimer: "Note: This report displays saved readings for reference only. It does not provide a medical diagnosis.",
downloadPDF: "Download Health Report (PDF)",


remindersTitle: "🔔 Health Reminders",
remindersSubtitle: "Schedule and manage your health reminders.",
createReminder: "Create New Reminder",
reminderTitleLabel: "Reminder Title",
reminderPlaceholder: "Example: Check Blood Pressure",
reminderTypeLabel: "Reminder Type",
typeBP: "Blood Pressure",
typeOxygen: "Oxygen Level",
typeHeart: "Heart Rate",
typeGeneral: "General Health",
reminderDateLabel: "Reminder Date",
reminderTimeLabel: "Reminder Time",
repeatLabel: "Repeat Reminder",
once: "One Time",
daily: "Daily",
weekly: "Weekly",
addReminder: "➕ Add Reminder",
myReminders: "My Reminders",
noReminders: "No reminders added yet.",

statusCompleted: "Completed",
statusOverdue: "Overdue",
statusUpcoming: "Upcoming",
deleteReminder: "Delete",

fillReminderDetails: "Please fill in all reminder details.",
selectFutureDate: "Please select a future date and time.",
reminderAdded: "Health reminder added successfully!",
notificationUnsupported: "Your browser does not support notifications.",
notificationEnabled: "Reminder notifications enabled!",
notificationDenied: "Notification permission was not granted."


    },

    mr: {
        dashboardTitle: "आरोग्य डॅशबोर्ड",
        dashboardSubtitle: "आरोग्याची माहिती आणि प्रगती तपासा.",
        menuDashboard: "डॅशबोर्ड",
        menuMonitoring: "आरोग्य तपासणी",
        menuAssistant: "एआय सहाय्यक",
        menuHistory: "आरोग्य इतिहास",
        menuReports: "अहवाल",
        sidebarTagline: "अधिक स्मार्ट आरोग्य सेवा.",

        monitoringTitle: "आरोग्य तपासणी",
        monitoringDescription: "तुमची नवीनतम आरोग्य माहिती भरा.",
        bpTitle: "रक्तदाब",
        bpDescription: "तुमचा रक्तदाब भरा.",
        systolicLabel: "सिस्टोलिक (mmHg)",
        diastolicLabel: "डायस्टोलिक (mmHg)",
        example120: "उदाहरण: 120",
        example80: "उदाहरण: 80",
        analyzeBP: "रक्तदाब तपासा",

        oxygenTitle: "ऑक्सिजन पातळी",
        oxygenDescription: "तुमची ऑक्सिजन पातळी भरा.",
        oxygenLabel: "SpO₂ (%)",
        example98: "उदाहरण: 98",
        analyzeOxygen: "ऑक्सिजन तपासा",

        heartTitle: "हृदयाचे ठोके",
        heartDescription: "तुमच्या हृदयाच्या ठोक्यांची माहिती भरा.",
        heartLabel: "हृदयाचे ठोके (BPM)",
        example75: "उदाहरण: 75",
        analyzeHeart: "हृदयाचे ठोके तपासा",

        saveRecord: "आरोग्य माहिती जतन करा",
        saveDescription: "भविष्यातील संदर्भासाठी आरोग्य माहिती जतन करा.",

        historyTitle: "आरोग्य इतिहास",
historySubtitle: "यापूर्वी जतन केलेली आरोग्य माहिती.",
clearHistory: "इतिहास हटवा",
dateTime: "दिनांक आणि वेळ",
patient: "रुग्ण",
age: "वय",
bp: "रक्तदाब",
spo2: "ऑक्सिजन",
heartRate: "हृदयाचे ठोके",
noRecords: "अद्याप कोणतीही नोंद जतन केलेली नाही.",


reportsTitle: "📊 आरोग्य अहवाल",
reportsSubtitle: "तुमची नवीनतम आरोग्य माहिती.",
refreshReport: "🔄 अहवाल अपडेट करा",
totalRecordsTitle: "एकूण नोंदी",
latestBP: "नवीनतम रक्तदाब",
latestOxygen: "नवीनतम ऑक्सिजन",
latestHeart: "नवीनतम हृदयाचे ठोके",
latestDetails: "नवीनतम मोजमापाची माहिती",
reportDisclaimer: "टीप: हा अहवाल फक्त जतन केलेल्या नोंदी दाखवतो. हा वैद्यकीय निदान देत नाही.",
downloadPDF: "आरोग्य अहवाल डाउनलोड करा (PDF)",


remindersTitle: "🔔 आरोग्य स्मरणपत्रे",
remindersSubtitle: "तुमची आरोग्य स्मरणपत्रे तयार करा आणि व्यवस्थापित करा.",
createReminder: "नवीन स्मरणपत्र तयार करा",
reminderTitleLabel: "स्मरणपत्राचे नाव",
reminderPlaceholder: "उदा. रक्तदाब तपासा",
reminderTypeLabel: "स्मरणपत्राचा प्रकार",
typeBP: "रक्तदाब",
typeOxygen: "ऑक्सिजन पातळी",
typeHeart: "हृदयाचे ठोके",
typeGeneral: "सामान्य आरोग्य",
reminderDateLabel: "स्मरणपत्राची तारीख",
reminderTimeLabel: "स्मरणपत्राची वेळ",
repeatLabel: "स्मरणपत्र पुन्हा",
once: "एकदाच",
daily: "दररोज",
weekly: "दर आठवड्याला",
addReminder: "➕ स्मरणपत्र जोडा",
myReminders: "माझी स्मरणपत्रे",
noReminders: "अद्याप कोणतेही स्मरणपत्र जोडलेले नाही.",

statusCompleted: "पूर्ण झाले",
statusOverdue: "मुदत संपली",
statusUpcoming: "येणारे",
deleteReminder: "हटवा",

fillReminderDetails: "कृपया स्मरणपत्राची सर्व माहिती भरा.",
selectFutureDate: "कृपया भविष्यातील तारीख आणि वेळ निवडा.",
reminderAdded: "आरोग्य स्मरणपत्र यशस्वीरित्या जोडले!",
notificationUnsupported: "तुमचा ब्राउझर नोटिफिकेशनला समर्थन देत नाही.",
notificationEnabled: "स्मरणपत्र नोटिफिकेशन सुरू झाले!",
notificationDenied: "नोटिफिकेशनची परवानगी मिळाली नाही."


    },

    hi: {
        dashboardTitle: "स्वास्थ्य डैशबोर्ड",
        dashboardSubtitle: "अपनी स्वास्थ्य जानकारी और प्रगति देखें।",
        menuDashboard: "डैशबोर्ड",
        menuMonitoring: "स्वास्थ्य निगरानी",
        menuAssistant: "एआई सहायक",
        menuHistory: "स्वास्थ्य इतिहास",
        menuReports: "रिपोर्ट",
        sidebarTagline: "स्वास्थ्य सेवा को बनाएं बेहतर।",

        monitoringTitle: "स्वास्थ्य निगरानी",
        monitoringDescription: "अपनी नवीनतम स्वास्थ्य जानकारी भरें।",
        bpTitle: "रक्तचाप",
        bpDescription: "अपना रक्तचाप दर्ज करें।",
        systolicLabel: "सिस्टोलिक (mmHg)",
        diastolicLabel: "डायस्टोलिक (mmHg)",
        example120: "उदाहरण: 120",
        example80: "उदाहरण: 80",
        analyzeBP: "रक्तचाप जांचें",

        oxygenTitle: "ऑक्सीजन स्तर",
        oxygenDescription: "अपना ऑक्सीजन स्तर दर्ज करें।",
        oxygenLabel: "SpO₂ (%)",
        example98: "उदाहरण: 98",
        analyzeOxygen: "ऑक्सीजन जांचें",

        heartTitle: "हृदय गति",
        heartDescription: "अपनी हृदय गति दर्ज करें।",
        heartLabel: "हृदय गति (BPM)",
        example75: "उदाहरण: 75",
        analyzeHeart: "हृदय गति जांचें",

        saveRecord: "स्वास्थ्य रिकॉर्ड सेव करें",
        saveDescription: "भविष्य के संदर्भ के लिए अपनी स्वास्थ्य जानकारी सेव करें।",

        historyTitle: "स्वास्थ्य इतिहास",
historySubtitle: "पहले से सेव की गई स्वास्थ्य जानकारी।",
clearHistory: "इतिहास हटाएं",
dateTime: "दिनांक और समय",
patient: "मरीज",
age: "उम्र",
bp: "रक्तचाप",
spo2: "ऑक्सीजन",
heartRate: "हृदय गति",
noRecords: "अभी तक कोई रिकॉर्ड सेव नहीं किया गया है।",


reportsTitle: "📊 स्वास्थ्य रिपोर्ट",
reportsSubtitle: "आपकी नवीनतम स्वास्थ्य जानकारी।",
refreshReport: "🔄 रिपोर्ट अपडेट करें",
totalRecordsTitle: "कुल रिकॉर्ड",
latestBP: "नवीनतम रक्तचाप",
latestOxygen: "नवीनतम ऑक्सीजन",
latestHeart: "नवीनतम हृदय गति",
latestDetails: "नवीनतम माप की जानकारी",
reportDisclaimer: "नोट: यह रिपोर्ट केवल सेव की गई रीडिंग दिखाती है। यह कोई मेडिकल निदान नहीं देती।",
downloadPDF: "स्वास्थ्य रिपोर्ट डाउनलोड करें (PDF)",


remindersTitle: "🔔 स्वास्थ्य रिमाइंडर",
remindersSubtitle: "अपने स्वास्थ्य रिमाइंडर बनाएं और मैनेज करें।",
createReminder: "नया रिमाइंडर बनाएं",
reminderTitleLabel: "रिमाइंडर का नाम",
reminderPlaceholder: "उदाहरण: रक्तचाप जांचें",
reminderTypeLabel: "रिमाइंडर का प्रकार",
typeBP: "रक्तचाप",
typeOxygen: "ऑक्सीजन स्तर",
typeHeart: "हृदय गति",
typeGeneral: "सामान्य स्वास्थ्य",
reminderDateLabel: "रिमाइंडर की तारीख",
reminderTimeLabel: "रिमाइंडर का समय",
repeatLabel: "रिमाइंडर दोहराएं",
once: "एक बार",
daily: "हर दिन",
weekly: "हर सप्ताह",
addReminder: "➕ रिमाइंडर जोड़ें",
myReminders: "मेरे रिमाइंडर",
noReminders: "अभी तक कोई रिमाइंडर नहीं जोड़ा गया है।",

statusCompleted: "पूरा हुआ",
statusOverdue: "समय समाप्त",
statusUpcoming: "आने वाला",
deleteReminder: "हटाएं",

fillReminderDetails: "कृपया रिमाइंडर की सभी जानकारी भरें।",
selectFutureDate: "कृपया भविष्य की तारीख और समय चुनें।",
reminderAdded: "स्वास्थ्य रिमाइंडर सफलतापूर्वक जोड़ा गया!",
notificationUnsupported: "आपका ब्राउज़र नोटिफिकेशन का समर्थन नहीं करता।",
notificationEnabled: "रिमाइंडर नोटिफिकेशन चालू हो गए!",
notificationDenied: "नोटिफिकेशन की अनुमति नहीं मिली।"


    }

};



function changeLanguage() {

    const language = document.getElementById("languageSelect").value;

    const elements = document.querySelectorAll("[data-i18n]");

    elements.forEach(element => {

        const key = element.getAttribute("data-i18n");

        if (translations[language][key]) {
            element.textContent = translations[language][key];
        }

    });
    const placeholders = document.querySelectorAll("[data-i18n-placeholder]");

placeholders.forEach(element => {
    const key = element.getAttribute("data-i18n-placeholder");

    if (translations[language][key]) {
        element.placeholder = translations[language][key];
    }
});
displayHealthHistory();
displayHealthReminders();

}

// ===============================
// HEALTH REMINDER SYSTEM
// ===============================

// Load saved reminders
function getHealthReminders() {

    try {
        return JSON.parse(
            localStorage.getItem("healthReminders") || "[]"
        );
    } catch (error) {
        console.error("Reminder loading error:", error);
        return [];
    }

}


// Add new reminder
function addHealthReminder() {

    const language =
        document.getElementById("languageSelect")?.value || "en";

    const t = translations[language] || translations.en;

    const title = document.getElementById("reminderTitle").value.trim();
    const type = document.getElementById("reminderType").value;
    const date = document.getElementById("reminderDate").value;
    const time = document.getElementById("reminderTime").value;

    if (!title || !date || !time) {
        alert(t.fillReminderDetails);
        return;
    }

    const selectedDateTime = new Date(date + "T" + time);

    if (isNaN(selectedDateTime.getTime()) ||
        selectedDateTime.getTime() <= Date.now()) {
        alert(t.selectFutureDate);
        return;
    }

    const reminders = getHealthReminders();

    const newReminder = {
        id: Date.now(),
        title: title,
        type: type,
        date: date,
        time: time,
        notified: false,
        repeat: document.getElementById("reminderRepeat").value
    };

    reminders.push(newReminder);

    localStorage.setItem(
        "healthReminders",
        JSON.stringify(reminders)
    );

    document.getElementById("reminderTitle").value = "";
    document.getElementById("reminderDate").value = "";
    document.getElementById("reminderTime").value = "";

    displayHealthReminders();

    alert(t.reminderAdded);
}

// Display reminders
function displayHealthReminders() {

    const reminderList = document.getElementById("reminderList");
    if (!reminderList) return;

    const language =
        document.getElementById("languageSelect")?.value || "en";

    const t = translations[language] || translations.en;

    const reminders = getHealthReminders();

    reminderList.replaceChildren();

    if (reminders.length === 0) {
        const message = document.createElement("p");
        message.textContent = t.noReminders;
        reminderList.appendChild(message);
        return;
    }

    reminders.sort((a, b) =>
        new Date(a.date + "T" + a.time) -
        new Date(b.date + "T" + b.time)
    );

    const typeKeys = {
        "Blood Pressure": "typeBP",
        "Oxygen Level": "typeOxygen",
        "Heart Rate": "typeHeart",
        "General Health": "typeGeneral"
    };

    const repeatText = {
        once: t.once,
        daily: t.daily,
        weekly: t.weekly
    };

    reminders.forEach(function(reminder) {

        const card = document.createElement("div");
        card.className = "reminder-card";

        const heading = document.createElement("h4");
        heading.textContent = "🔔 " + reminder.title;

        const details = document.createElement("p");

        const typeKey = typeKeys[reminder.type];
        const translatedType = typeKey ? t[typeKey] : reminder.type;

        details.textContent =
            translatedType + " | " +
            reminder.date + " | " +
            reminder.time + " | " +
            (repeatText[reminder.repeat] || t.once);

        const status = document.createElement("span");

        const reminderDateTime = new Date(
            reminder.date + "T" + reminder.time
        ).getTime();

        if (reminder.notified) {
            status.textContent = t.statusCompleted;
            status.style.color = "green";

        } else if (reminderDateTime < Date.now()) {
            status.textContent = t.statusOverdue;
            status.style.color = "red";

        } else {
            status.textContent = t.statusUpcoming;
            status.style.color = "#1976d2";
        }

        status.style.display = "block";
        status.style.marginTop = "8px";
        status.style.fontWeight = "bold";

        const deleteButton = document.createElement("button");
        deleteButton.textContent = t.deleteReminder;

        deleteButton.onclick = function() {
            deleteHealthReminder(reminder.id);
        };

        card.appendChild(heading);
        card.appendChild(details);
        card.appendChild(status);
        card.appendChild(deleteButton);

        reminderList.appendChild(card);
    });
}


// Delete reminder
function deleteHealthReminder(id) {

    const reminders = getHealthReminders();

    const updatedReminders = reminders.filter(
        reminder => reminder.id !== id
    );

    localStorage.setItem(
        "healthReminders",
        JSON.stringify(updatedReminders)
    );

    displayHealthReminders();

}


// Load reminders when website opens
document.addEventListener("DOMContentLoaded", function() {
    displayHealthReminders();
});

// ===============================
// REMINDER NOTIFICATIONS
// ===============================

// Request notification permission
function enableReminderNotifications() {

    const language =
        document.getElementById("languageSelect")?.value || "en";

    const t = translations[language] || translations.en;

    if (!("Notification" in window)) {
        alert(t.notificationUnsupported);
        return;
    }

    Notification.requestPermission().then(function(permission) {

        if (permission === "granted") {
            alert(t.notificationEnabled);
        } else {
            alert(t.notificationDenied);
        }

    });
}


// Check for due reminders

function checkDueReminders() {

    if (!("Notification" in window) ||
        Notification.permission !== "granted") {
        return;
    }

    const reminders = getHealthReminders();
    const now = Date.now();
    let updated = false;

    reminders.forEach(function(reminder) {

        const reminderTime = new Date(
            reminder.date + "T" + reminder.time
        ).getTime();

        if (
            !reminder.notified &&
            reminderTime <= now
        ) {

            new Notification("HealthCare AI Reminder", {
                body: reminder.title + " - " + reminder.type
            }
        );
        playReminderSound();

            if (
                reminder.repeat === "daily" ||
                reminder.repeat === "weekly"
            ) {

                const nextDate = new Date(
                    reminder.date + "T" + reminder.time
                );

                const daysToAdd =
                    reminder.repeat === "daily" ? 1 : 7;

                nextDate.setDate(
                    nextDate.getDate() + daysToAdd
                );

                // Skip missed repeat dates
                while (nextDate.getTime() <= now) {
                    nextDate.setDate(
                        nextDate.getDate() + daysToAdd
                    );
                }

                // Format date using local time
                const year = nextDate.getFullYear();
                const month = String(
                    nextDate.getMonth() + 1
                ).padStart(2, "0");

                const day = String(
                    nextDate.getDate()
                ).padStart(2, "0");

                reminder.date =
                    year + "-" + month + "-" + day;

                reminder.notified = false;

            } else {

                reminder.notified = true;

            }

            updated = true;

        }

    });

    if (updated) {

        localStorage.setItem(
            "healthReminders",
            JSON.stringify(reminders)
        );

        displayHealthReminders();

    }

}
function playReminderSound() {

    const audioContext = new (
        window.AudioContext || window.webkitAudioContext
    )();

    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(
        800,
        audioContext.currentTime
    );

    gainNode.gain.setValueAtTime(
        0.2,
        audioContext.currentTime
    );

    oscillator.start();

    oscillator.stop(audioContext.currentTime + 0.5);

    oscillator.onended = function() {
        audioContext.close();
    };
}

// Check every 15 seconds while website is open
setInterval(checkDueReminders, 15000);


function startVoiceRecognition() {

    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    const voiceStatus = document.getElementById("voiceStatus");
    const micButton = document.getElementById("micButton");
    const userMessage = document.getElementById("userMessage");

    if (!SpeechRecognition) {
        voiceStatus.textContent =
            "Speech recognition is not supported in this browser.";
        return;
    }

    const recognition = new SpeechRecognition();

    const language =
        document.getElementById("languageSelect")?.value || "en";

    const voiceLanguages = {
        en: "en-IN",
        mr: "mr-IN",
        hi: "hi-IN"
    };

    recognition.lang = voiceLanguages[language] || "en-IN";
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    voiceStatus.textContent = "🎤 Listening... Speak now!";
    micButton.disabled = true;

    recognition.onresult = function(event) {

        let transcript = "";

        for (let i = event.resultIndex; i < event.results.length; i++) {
            transcript += event.results[i][0].transcript;
        }

        userMessage.value = transcript;

        if (event.results[event.results.length - 1].isFinal) {
            voiceStatus.textContent =
                "✅ Voice captured successfully!";
        }
    };

    recognition.onerror = function(event) {
        voiceStatus.textContent =
            "Voice recognition error: " + event.error;
        micButton.disabled = false;
    };

    
recognition.onend = function() {

    micButton.disabled = false;

    if (userMessage.value.trim() !== "") {
        sendMessage();
    }

};


    try {
        recognition.start();
    } catch (error) {
        voiceStatus.textContent =
            "Unable to start microphone. Please try again.";
        micButton.disabled = false;
    }
}


function speakAssistantResponse(text) {

    if (!("speechSynthesis" in window)) {
        alert("Your browser does not support voice output.");
        return;
    }

    // Stop any previous speech
    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);

    const language =
        document.getElementById("languageSelect")?.value || "en";

    const voiceLanguages = {
        en: "en-IN",
        mr: "mr-IN",
        hi: "hi-IN"
    };

    speech.lang = voiceLanguages[language] || "en-IN";

// Select a voice matching the chosen language
const availableVoices = window.speechSynthesis.getVoices();

const selectedVoice = availableVoices.find(voice =>
    voice.lang.toLowerCase().startsWith(language)
);

if (selectedVoice) {
    speech.voice = selectedVoice;
}

    speech.rate = 0.9;
    speech.pitch = 1;

    window.speechSynthesis.speak(speech);
}

async function testBackendConnection() {

    try {

        const response = await fetch(
            "http://localhost:5000/api/test"
        );

        const data = await response.json();

        console.log(data.message);

    } catch (error) {

        console.error("Backend connection failed:", error);

    }

}
