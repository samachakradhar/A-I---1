export function analyzeTeluguInputNLP(text, userPreferredLanguageMode = 'auto') {
    const teluguScriptRegex = /[\u0C00-\u0C7F]/;
    const devanagariScriptRegex = /[\u0900-\u097F]/;
    const tamilScriptRegex = /[\u0B80-\u0BFF]/;
    const kannadaScriptRegex = /[\u0C80-\u0CFF]/;
    const malayalamScriptRegex = /[\u0D00-\u0D7F]/;
    const bengaliScriptRegex = /[\u0980-\u09FF]/;
    const gujaratiScriptRegex = /[\u0A80-\u0AFF]/;
    const tenglishKeywordsRegex = /\b(entha|yada|ekkada|chappandi|cheppandi|cheppu|unnay|unnav|unnavi|ala|kavali|kavala|vasathulu|vasathi|feezu|feesulu|paisal|paatalu|seatulu|kursulu|kalesh|kaloja|udhyogalu|udhyogam|eamcet|emiti|enti|undhi|undha|ledhu|bro)\b/i;

    let detectedLang = 'other';
    if (teluguScriptRegex.test(text)) {
        detectedLang = 'telugu_script';
    } else if (devanagariScriptRegex.test(text)) {
        detectedLang = 'hindi_script';
    } else if (tamilScriptRegex.test(text)) {
        detectedLang = 'tamil_script';
    } else if (kannadaScriptRegex.test(text)) {
        detectedLang = 'kannada_script';
    } else if (malayalamScriptRegex.test(text)) {
        detectedLang = 'malayalam_script';
    } else if (bengaliScriptRegex.test(text)) {
        detectedLang = 'bengali_script';
    } else if (gujaratiScriptRegex.test(text)) {
        detectedLang = 'gujarati_script';
    } else if (tenglishKeywordsRegex.test(text)) {
        detectedLang = 'tenglish';
    }

    let promptInstructionHint = '';
    switch (userPreferredLanguageMode) {
        case 'telugu':
            promptInstructionHint = '\n[STRICT LANGUAGE MANDATE: You MUST generate your response strictly in simple, easy, everyday spoken Telugu Script (సులభమైన వాడుక తెలుగు). Use simple daily words that ordinary people can easily understand. Do NOT use complex formal/literary words].';
            break;
        case 'tenglish':
            promptInstructionHint = '\n[STRICT LANGUAGE MANDATE: You MUST generate your response strictly in simple, conversational Roman Telugu / Tenglish (Telugu using English characters) with easy everyday words].';
            break;
        case 'hindi':
            promptInstructionHint = '\n[STRICT LANGUAGE MANDATE: You MUST generate your response strictly in natural Hindi Script (हिंदी)].';
            break;
        case 'tamil':
            promptInstructionHint = '\n[STRICT LANGUAGE MANDATE: You MUST generate your response strictly in natural Tamil Script (தமிழ்)].';
            break;
        case 'kannada':
            promptInstructionHint = '\n[STRICT LANGUAGE MANDATE: You MUST generate your response strictly in natural Kannada Script (ಕನ್ನಡ)].';
            break;
        case 'spanish':
            promptInstructionHint = '\n[STRICT LANGUAGE MANDATE: You MUST generate your response strictly in Spanish (Español)].';
            break;
        case 'english':
            promptInstructionHint = '\n[STRICT LANGUAGE MANDATE: You MUST generate your response strictly in simple English].';
            break;
        default: // auto
            if (detectedLang === 'telugu_script') {
                promptInstructionHint = '\n[STRICT LANGUAGE MANDATE: User input is in Telugu script. Respond strictly in simple, easy, everyday spoken Telugu script (సులభమైన వాడుక తెలుగు) that ordinary people can easily understand. Do NOT use complex formal words].';
            } else if (detectedLang === 'hindi_script') {
                promptInstructionHint = '\n[STRICT LANGUAGE MANDATE: User input is in Hindi / Devanagari script. Respond strictly in natural Hindi script (हिंदी)].';
            } else if (detectedLang === 'tamil_script') {
                promptInstructionHint = '\n[STRICT LANGUAGE MANDATE: User input is in Tamil script. Respond strictly in natural Tamil script (தமிழ்)].';
            } else if (detectedLang === 'kannada_script') {
                promptInstructionHint = '\n[STRICT LANGUAGE MANDATE: User input is in Kannada script. Respond strictly in natural Kannada script (ಕನ್ನಡ)].';
            } else if (detectedLang === 'malayalam_script') {
                promptInstructionHint = '\n[STRICT LANGUAGE MANDATE: User input is in Malayalam script. Respond strictly in natural Malayalam script (മലയാളം)].';
            } else if (detectedLang === 'bengali_script') {
                promptInstructionHint = '\n[STRICT LANGUAGE MANDATE: User input is in Bengali script. Respond strictly in natural Bengali script (বাংলা)].';
            } else if (detectedLang === 'gujarati_script') {
                promptInstructionHint = '\n[STRICT LANGUAGE MANDATE: User input is in Gujarati script. Respond strictly in natural Gujarati script (ગુજરાતી)].';
            } else if (detectedLang === 'tenglish') {
                promptInstructionHint = '\n[STRICT LANGUAGE MANDATE: User input is in Romanized Telugu / Tenglish. Respond strictly in simple, conversational Tenglish using easy daily words].';
            } else {
                promptInstructionHint = '\n[STRICT LANGUAGE MANDATE: Automatically detect the exact language of the user\'s input (e.g. English, Hindi, Telugu, Tamil, Kannada, Spanish, French, German, Japanese, etc.) and generate your entire response strictly in that SAME language using simple, easy-to-understand words.]';
            }
            break;
    }

    return {
        detectedLang,
        promptInstructionHint
    };
}
