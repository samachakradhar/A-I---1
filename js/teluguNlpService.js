/**
 * Telugu NLP & Indic Language Script Processing Engine
 * Handles automatic language script detection and intent mapping
 */

const INDIC_LANG_CONFIGS = [
    { code: 'auto', label: 'Auto (ఆటో)', name: 'Auto Detect', flag: '🌐' },
    { code: 'te-script', label: 'తెలుగు Script', name: 'Telugu Script', flag: '🇮🇳' },
    { code: 'tenglish', label: 'Tenglish (Roman)', name: 'Tenglish', flag: '💬' },
    { code: 'hi', label: 'हिंदी (Hindi)', name: 'Hindi', flag: '🇮🇳' },
    { code: 'ta', label: 'தமிழ் (Tamil)', name: 'Tamil', flag: '🇮🇳' },
    { code: 'kn', label: 'ಕನ್ನಡ (Kannada)', name: 'Kannada', flag: '🇮🇳' },
    { code: 'ml', label: 'മലയാളം (Malayalam)', name: 'Malayalam', flag: '🇮🇳' },
    { code: 'en', label: 'English', name: 'English', flag: '🇬🇧' }
];

let activeLanguageMode = 'auto';

function detectIndicScriptType(text) {
    if (!text) return 'en';

    // Count Telugu Unicode characters (U+0C00 to U+0C7F)
    const teluguMatch = text.match(/[\u0C00-\u0C7F]/g);
    if (teluguMatch && teluguMatch.length >= 2) {
        return 'te-script';
    }

    // Count Devanagari Unicode characters (U+0900 to U+097F)
    const hindiMatch = text.match(/[\u0900-\u097F]/g);
    if (hindiMatch && hindiMatch.length >= 2) {
        return 'hi';
    }

    // Count Tamil Unicode characters (U+0B80 to U+0BFF)
    const tamilMatch = text.match(/[\u0B80-\u0BFF]/g);
    if (tamilMatch && tamilMatch.length >= 2) {
        return 'ta';
    }

    // Count Kannada Unicode characters (U+0C80 to U+0CFF)
    const kannadaMatch = text.match(/[\u0C80-\u0CFF]/g);
    if (kannadaMatch && kannadaMatch.length >= 2) {
        return 'kn';
    }

    // Check for common Roman Telugu (Tenglish) phonetic words
    const tenglishPatterns = /\b(unnavu|unnam|kavali|cheppu|ela|entha|feezu|paisal|ekkada|yada|eamcet|counseling|hostelu|kamposu|chudali|avuna|bro|anna|undhi|undha|ledhu)\b/i;
    if (tenglishPatterns.test(text)) {
        return 'tenglish';
    }

    return 'en';
}

function analyzeTeluguInputNLP(text) {
    if (!text || typeof text !== 'string') return { detectedLanguage: 'en', matchedCategory: null };

    const detectedLanguage = detectIndicScriptType(text);
    let matchedCategory = null;

    const lower = text.toLowerCase();

    if (/ఫీజు|రుసుము|feezu|fees|paisal|cost/i.test(lower)) {
        matchedCategory = 'fees';
    } else if (/ఉద్యోగాలు|ప్లేస్‌మెంట్లు|placements|package|jobs|companies/i.test(lower)) {
        matchedCategory = 'placements';
    } else if (/కోర్సులు|విభాగాలు|courses|branches|departments/i.test(lower)) {
        matchedCategory = 'courses';
    } else if (/వసతి|హాస్టల్|hostel/i.test(lower)) {
        matchedCategory = 'hostel';
    } else if (/చేరికలు|అడ్మిషన్లు|admissions|eamcet|counselling/i.test(lower)) {
        matchedCategory = 'admissions';
    } else if (/లొకేషన్|ఎక్కడ ఉంది|address|ekkada|yada/i.test(lower)) {
        matchedCategory = 'location';
    } else if (/సంప్రదించండి|ఫోన్ నెంబర్|contact|phone/i.test(lower)) {
        matchedCategory = 'contact';
    }

    return {
        detectedLanguage,
        matchedCategory
    };
}
