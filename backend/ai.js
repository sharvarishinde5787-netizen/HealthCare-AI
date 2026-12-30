

function getAIResponse(message, language = "en") {

    const text = message.toLowerCase();

    const responses = {

        en: {
            greeting: "Hello! Welcome to HealthCare AI. How can I help you with general health information?",
            bp: "Blood pressure has two readings: systolic and diastolic. A single reading cannot determine your overall health. Please discuss unusual readings with a healthcare professional.",
            oxygen: "SpO2 measures oxygen saturation in your blood. Readings should be interpreted with symptoms and medical context. Seek urgent help if you have serious breathing difficulty.",
            heart: "Heart rate can change with age, activity, rest and other factors. If you have concerning symptoms, contact a healthcare professional.",
            diet: "A balanced diet includes fruits, vegetables, whole grains, protein sources and enough water.",
            exercise: "Regular, age-appropriate physical activity supports general health. Choose activities that feel comfortable and safe.",
            default: "I can help with general information about blood pressure, oxygen, heart rate, food and healthy habits. Please try asking about one of these topics."
        },

        mr: {
            greeting: "नमस्कार! HealthCare AI मध्ये तुमचे स्वागत आहे. मी सामान्य आरोग्यविषयक माहिती देऊ शकतो.",
            bp: "रक्तदाबामध्ये सिस्टोलिक आणि डायस्टोलिक अशा दोन रीडिंग असतात. एका रीडिंगवरून संपूर्ण आरोग्य ठरवता येत नाही.",
            oxygen: "SpO2 रक्तातील ऑक्सिजनची पातळी दर्शवते. रीडिंगचा अर्थ लक्षणे आणि वैद्यकीय परिस्थितीनुसार समजून घ्यावा.",
            heart: "हृदयाचे ठोके वय, हालचाल आणि विश्रांतीनुसार बदलू शकतात.",
            diet: "संतुलित आहारामध्ये फळे, भाज्या, धान्य, प्रथिने आणि पुरेसे पाणी यांचा समावेश असतो.",
            exercise: "नियमित आणि सुरक्षित शारीरिक हालचाल सामान्य आरोग्यासाठी फायदेशीर असते.",
            default: "मी रक्तदाब, ऑक्सिजन, हृदयाचे ठोके, आहार आणि आरोग्यदायी सवयींबद्दल माहिती देऊ शकतो."
        },

        hi: {
            greeting: "नमस्ते! HealthCare AI में आपका स्वागत है। मैं सामान्य स्वास्थ्य जानकारी दे सकता हूँ।",
            bp: "ब्लड प्रेशर में सिस्टोलिक और डायस्टोलिक दो रीडिंग होती हैं। केवल एक रीडिंग से पूरा स्वास्थ्य निर्धारित नहीं होता।",
            oxygen: "SpO2 खून में ऑक्सीजन का स्तर बताता है। इसकी रीडिंग को लक्षणों और चिकित्सा स्थिति के साथ समझना चाहिए।",
            heart: "हृदय गति उम्र, गतिविधि और आराम के अनुसार बदल सकती है।",
            diet: "संतुलित आहार में फल, सब्जियाँ, अनाज, प्रोटीन और पर्याप्त पानी शामिल होते हैं।",
            exercise: "नियमित और सुरक्षित शारीरिक गतिविधि सामान्य स्वास्थ्य के लिए अच्छी होती है।",
            default: "मैं ब्लड प्रेशर, ऑक्सीजन, हृदय गति, भोजन और स्वस्थ आदतों के बारे में जानकारी दे सकता हूँ।"
        }

    };

    const lang = responses[language] ? language : "en";
    const reply = responses[lang];

    if (/^(hi|hello|hey|नमस्ते|नमस्कार)$/i.test(text)) {
        return reply.greeting;
    }

    if (text.includes("blood pressure") ||
        text.includes("bp") ||
        text.includes("रक्तदाब") ||
        text.includes("ब्लड प्रेशर")) {
        return reply.bp;
    }

    if (text.includes("oxygen") ||
        text.includes("spo2") ||
        text.includes("ऑक्सीजन") ||
        text.includes("ऑक्सिजन")) {
        return reply.oxygen;
    }

    if (text.includes("heart") ||
        text.includes("heartbeat") ||
        text.includes("हृदय") ||
        text.includes("दिल की धड़कन")) {
        return reply.heart;
    }

    if (text.includes("diet") ||
        text.includes("food") ||
        text.includes("आहार") ||
        text.includes("भोजन")) {
        return reply.diet;
    }

    if (text.includes("exercise") ||
        text.includes("व्यायाम") ||
        text.includes("कसरत")) {
        return reply.exercise;
    }

    return reply.default;
}

module.exports = { getAIResponse };
