/**
 * CHEKRO LLM Predictive Engine & Context Expansion
 * Autocomplete prediction bar, Tab key completion, and single-keyword prompt expansion
 */

const CHEKRO_PREDICTION_KNOWLEDGE = [
    { key: "qis", full: "qis college overview, courses, fees, placements, and campus details" },
    { key: "qiscet", full: "qiscet autonomous status, NIRF ranking, EAMCET code, and admissions" },
    { key: "fee", full: "fee structure for B.Tech, M.Tech, MBA, and Hostel" },
    { key: "btech", full: "btech courses offered, seat intake, and AP EAMCET counselling code" },
    { key: "placement", full: "placement statistics, highest package, average salary, and recruiters" },
    { key: "hostel", full: "hostel facilities, food menu, security deposit, and yearly fee" },
    { key: "admission", full: "admission procedure for B.Tech via EAMCET code QISE" },
    { key: "python", full: "python code to solve data structures and algorithm problems" },
    { key: "java", full: "java code snippet with object oriented principles" },
    { key: "c++", full: "c++ program with fast I/O and competitive coding logic" },
    { key: "react", full: "react component code with hooks and state management" },
    { key: "location", full: "location address and contact details of QIS College, Ongole" },
    { key: "who am i", full: "who am I and what facts do you remember about me" },
    { key: "what is", full: "what is the admission eligibility criteria for QIS College" },
    { key: "how to", full: "how to apply for B.Tech admission and hostel allotment" }
];

let currentActivePrediction = "";

function findChekroPrediction(inputVal) {
    const clean = (inputVal || "").toLowerCase().trim();
    if (!clean || clean.length < 2) return "";

    // Prefer prefix matches first so short inputs like "in" don't falsely trigger unrelated phrases
    const prefixMatch = CHEKRO_PREDICTION_KNOWLEDGE.find(item => item.key.startsWith(clean));
    if (prefixMatch && prefixMatch.full.toLowerCase() !== clean) {
        return prefixMatch.full;
    }

    const tokenMatch = CHEKRO_PREDICTION_KNOWLEDGE.find(item => {
        const escaped = item.key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        return new RegExp(`(^|\\s)${escaped}(\\s|$)`, 'i').test(clean);
    });
    if (tokenMatch && tokenMatch.full.toLowerCase() !== clean) {
        return tokenMatch.full;
    }

    return "";
}

function handleChekroInputChange(inputVal) {
    const bar = document.getElementById('chekroPredictiveBar');
    const txt = document.getElementById('chekroPredictText');
    if (!bar || !txt) return;

    const match = findChekroPrediction(inputVal);
    if (match) {
        currentActivePrediction = match;
        txt.textContent = match;
        bar.style.display = 'flex';
    } else {
        bar.style.display = 'none';
        currentActivePrediction = "";
    }
}

function applyChekroPrediction() {
    const inputField = document.getElementById('chatInput');
    const bar = document.getElementById('chekroPredictiveBar');
    if (inputField && currentActivePrediction) {
        inputField.value = currentActivePrediction;
        if (bar) bar.style.display = 'none';
        currentActivePrediction = "";
        inputField.focus();
    }
}

function expandSingleKeywordContext(text) {
    if (!text || typeof text !== 'string') return text;
    const cleanText = text.trim().toLowerCase();

    const greetingRegex = /^(hi+|hello+|hey+|hlo+|hy+|hola|namaste+|నమస్తే|నమస్కారం|హాయ్+|yo|greetings|good morning|good afternoon|good evening)$/i;
    if (greetingRegex.test(cleanText)) {
        return text;
    }

    const words = text.trim().split(/\s+/);
    if (words.length > 2) return text;

    const keyword = words[0].toLowerCase();
    const keywordMap = {
        "qis": "Provide a comprehensive, high-quality overview of QIS College of Engineering and Technology (QISCET) including JNTUK Autonomous status, NAAC A+ Grade, courses offered, fee structure, placement stats, and campus location in Ongole.",
        "qiscet": "Provide a comprehensive, high-quality overview of QIS College of Engineering and Technology (QISCET) including JNTUK Autonomous status, NAAC A+ Grade, courses offered, fee structure, placement stats, and campus location in Ongole.",
        "fee": "Provide a comprehensive break-down of the fee structure for B.Tech (4 years), M.Tech (2 years), MBA, MCA, BCA, and Hostel fees at QIS College.",
        "fees": "Provide a comprehensive break-down of the fee structure for B.Tech (4 years), M.Tech (2 years), MBA, MCA, BCA, and Hostel fees at QIS College.",
        "placement": "Explain the full placement statistics at QIS College including 824+ offers, highest package of 10 LPA by DAZN, average package, top recruiters, and training programs.",
        "placements": "Explain the full placement statistics at QIS College including 824+ offers, highest package of 10 LPA by DAZN, average package, top recruiters, and training programs.",
        "btech": "Detail all B.Tech engineering branches available at QIS College, specialization options (CSE, AI/ML, Data Science, Cyber Security), eligibility, and EAMCET code QISE.",
        "courses": "List all undergraduate (B.Tech) and postgraduate (M.Tech, MBA, MCA, BCA) programs offered at QIS College with department features.",
        "hostel": "Provide full details regarding QIS College hostels for boys and girls, annual hostel fee (INR 75,000), deposit, security, food, and room amenities.",
        "location": "Provide the exact address, location in Vengamukkapalem, Ongole, Prakasam district, bus routes, phone contact numbers, and email for QIS College.",
        "contact": "List all official contact numbers, admissions helpline phone numbers, email addresses, and campus location details for QIS College.",
        "principal": "Provide details about the Principal of QIS College, leadership, autonomous status under JNTUK, and NAAC A+ accreditation.",
        "admission": "Explain the complete AP EAMCET counselling admission process for QIS College (College Code: QISE) and management quota details.",
        "admissions": "Explain the complete AP EAMCET counselling admission process for QIS College (College Code: QISE) and management quota details.",
        "python": "Write clean, production-grade Python code to solve a real-time problem with comments and explanations.",
        "java": "Write clean, object-oriented Java code with proper main method and logic explanation.",
        "c++": "Write high-performance C++ code with standard library usage, fast input/output, and algorithmic logic."
    };

    return keywordMap[keyword] || text;
}
