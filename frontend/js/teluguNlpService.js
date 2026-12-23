/**
 * Telugu NLP & Indic Language Script Processing Engine
 * Handles automatic language script detection and intent mapping
 */

const INDIC_LANG_CONFIGS = [
    { code: 'auto', label: 'Auto (ఆటో)', name: 'Auto Detect', flag: '🌐' },
    { code: 'te-script', label: 'తెలుగు (Telugu)', name: 'Telugu Script', flag: '🇮🇳' },
    { code: 'tenglish', label: 'Tenglish (Roman Telugu)', name: 'Tenglish', flag: '💬' },
    { code: 'hi', label: 'हिंदी (Hindi)', name: 'Hindi', flag: '🇮🇳' },
    { code: 'ta', label: 'தமிழ் (Tamil)', name: 'Tamil', flag: '🇮🇳' },
    { code: 'kn', label: 'ಕನ್ನಡ (Kannada)', name: 'Kannada', flag: '🇮🇳' },
    { code: 'ml', label: 'മലയാളം (Malayalam)', name: 'Malayalam', flag: '🇮🇳' },
    { code: 'en', label: 'English', name: 'English', flag: '🇬🇧' }
];

let activeLanguageMode = 'auto';

function detectIndicScriptType(text) {
    if (!text) return 'en';

    const teluguMatch = text.match(/[\u0C00-\u0C7F]/g);
    if (teluguMatch && teluguMatch.length >= 2) return 'te-script';

    const hindiMatch = text.match(/[\u0900-\u097F]/g);
    if (hindiMatch && hindiMatch.length >= 2) return 'hi';

    const tamilMatch = text.match(/[\u0B80-\u0BFF]/g);
    if (tamilMatch && tamilMatch.length >= 2) return 'ta';

    const kannadaMatch = text.match(/[\u0C80-\u0CFF]/g);
    if (kannadaMatch && kannadaMatch.length >= 2) return 'kn';

    const malayalamMatch = text.match(/[\u0D00-\u0D7F]/g);
    if (malayalamMatch && malayalamMatch.length >= 2) return 'ml';

    const bengaliMatch = text.match(/[\u0980-\u09FF]/g);
    if (bengaliMatch && bengaliMatch.length >= 2) return 'bn';

    const gujaratiMatch = text.match(/[\u0A80-\u0AFF]/g);
    if (gujaratiMatch && gujaratiMatch.length >= 2) return 'gu';

    const tenglishPatterns = /\b(unnavu|unnam|unnay|kavali|cheppu|cheppandi|ela|entha|feezu|paisal|ekkada|yada|hostelu|chudali|avuna|undhi|undha|ledhu|emiti|enti|cheyi)\b/i;
    if (tenglishPatterns.test(text)) return 'tenglish';

    return 'en';
}

function getLanguageDisplayName(langCode) {
    const map = {
        'te-script': 'simple everyday spoken Telugu script (తెలుగు)',
        'tenglish': 'simple conversational Romanized Telugu (Tenglish)',
        'hi': 'natural Hindi script (हिंदी)',
        'ta': 'natural Tamil script (தமிழ்)',
        'kn': 'natural Kannada script (ಕನ್ನಡ)',
        'ml': 'natural Malayalam script (മലയാളം)',
        'bn': 'natural Bengali script (বাংলা)',
        'gu': 'natural Gujarati script (ગુજરાતી)',
        'en': 'clear simple English'
    };
    return map[langCode] || 'the same language as the user';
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
    } else if (/చేరికలు|అడ్మిషన్లు|admissions|eamcet|eapcet|counselling|counseling/i.test(lower)) {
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
