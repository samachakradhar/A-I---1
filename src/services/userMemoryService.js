/**
 * User Memory Service for QIS Bot
 * Automatically extracts, persists, and retrieves user personal data in localStorage
 */

const MEMORY_STORAGE_KEY = 'qis_user_personal_memory';

export function getUserMemory() {
    try {
        const raw = localStorage.getItem(MEMORY_STORAGE_KEY);
        return raw ? JSON.parse(raw) : { facts: [] };
    } catch (e) {
        return { facts: [] };
    }
}

export function saveUserMemory(memoryObj) {
    try {
        localStorage.setItem(MEMORY_STORAGE_KEY, JSON.stringify(memoryObj));
    } catch (e) {
        console.warn("Could not save user memory:", e);
    }
}

export function clearUserMemory() {
    localStorage.removeItem(MEMORY_STORAGE_KEY);
}

export function extractAndSaveUserFacts(userText) {
    if (!userText || typeof userText !== 'string') return;
    const memory = getUserMemory();
    let updated = false;

    const lower = userText.toLowerCase().trim();

    // 1. Name detection
    const namePatterns = [
        /(?:my name is|i am|i'm|call me|na peru|న పేరు|పేరు)\s+([a-zA-Z\u0C00-\u0C7F\s]{2,30})/i,
        /na peru\s+([a-zA-Z\s]{2,30})/i
    ];
    for (const pat of namePatterns) {
        const match = userText.match(pat);
        if (match && match[1]) {
            const extractedName = match[1].replace(/\b(studying|living|from|and|in|a|student)\b/gi, '').trim();
            const blacklistNames = ['a', 'the', 'student', 'boy', 'girl', 'qis', 'qiscet', 'college', 'looking', 'asking', 'searching', 'studying', 'user', 'bot'];
            if (extractedName && extractedName.length > 1 && !blacklistNames.includes(extractedName.toLowerCase())) {
                memory.name = extractedName;
                updated = true;
                break;
            }
        }
    }

    // 2. Branch / Course detection
    const branchPatterns = [
        /(?:my branch is|i am studying|i study|my course is|nenu|in)\s+(cse|ece|eee|civil|mechanical|mech|it|ai|aiml|data science|blockchain|mba|mca|bca|b\.tech|m\.tech)/i,
        /\b(cse|ece|eee|civil|mech|mechanical|data science|ai|aiml)\s+branch\b/i
    ];
    for (const pat of branchPatterns) {
        const match = userText.match(pat);
        if (match && match[1]) {
            memory.branch = match[1].toUpperCase();
            updated = true;
            break;
        }
    }

    // 3. Location detection
    const locationPatterns = [
        /(?:i am from|i live in|my hometown is|my city is|nenu|staying in)\s+([a-zA-Z\s]{3,25})/i
    ];
    for (const pat of locationPatterns) {
        const match = userText.match(pat);
        if (match && match[1]) {
            const loc = match[1].replace(/\b(college|student|here|now)\b/gi, '').trim();
            if (loc && loc.length > 2) {
                memory.location = loc;
                updated = true;
                break;
            }
        }
    }

    // 4. EAMCET / Rank detection
    const rankPatterns = [
        /(?:my rank is|eamcet rank is|rank|my score is)\s+(\d{3,7})/i
    ];
    for (const pat of rankPatterns) {
        const match = userText.match(pat);
        if (match && match[1]) {
            memory.rank = match[1];
            updated = true;
            break;
        }
    }

    // 5. Interests / Hobbies
    const interestPatterns = [
        /(?:i like|i am interested in|my interest is|my hobby is|naku)\s+([^,.!?]{3,50})/i
    ];
    for (const pat of interestPatterns) {
        const match = userText.match(pat);
        if (match && match[1]) {
            const interest = match[1].trim();
            if (interest && !memory.facts.includes(interest)) {
                memory.interests = interest;
                updated = true;
                break;
            }
        }
    }

    // 6. Explicit "remember that..." or "note that..." statement capture
    const rememberPattern = /(?:remember that|note that|remember|gurthu unchuko|gurthupettuko)\s+(.+)/i;
    const remMatch = userText.match(rememberPattern);
    if (remMatch && remMatch[1]) {
        const fact = remMatch[1].trim();
        if (fact && !memory.facts.includes(fact)) {
            memory.facts.push(fact);
            updated = true;
        }
    }

    if (updated) {
        saveUserMemory(memory);
    }
}

export function getUserMemoryPromptContext() {
    const memory = getUserMemory();
    const details = [];

    if (memory.name) details.push(`- User's Name: ${memory.name}`);
    if (memory.branch) details.push(`- User's Branch/Course: ${memory.branch}`);
    if (memory.location) details.push(`- User's Location/Hometown: ${memory.location}`);
    if (memory.rank) details.push(`- User's EAMCET Rank/Score: ${memory.rank}`);
    if (memory.interests) details.push(`- User's Interests/Hobbies: ${memory.interests}`);
    if (memory.facts && memory.facts.length > 0) {
        details.push(`- Additional Saved Facts about User: ${memory.facts.join('; ')}`);
    }

    if (details.length === 0) {
        return '\n[USER PERSONAL PROFILE MEMORY: No stored facts yet. If the user tells you their name, branch, interests, rank, or asks you to remember something about them, automatically remember it and confirm it to them.]\n';
    }

    return `\n[USER PERSONAL PROFILE MEMORY (PERSISTENT AUTOMATIC MEMORY STORED IN LOCALSTORAGE)]:
The following facts are currently remembered about the user:
${details.join('\n')}
MANDATE FOR PERSONALIZED RESPONSES:
- When the user asks "who am I?", "what is my name?", "what do you know about me?", "do you remember me?", "what course am I studying?", or any question about themselves, answer accurately using these saved facts above.
- Whenever answering general or college questions, personalize your response warmly using the user's name (${memory.name || 'friend'}) and background if appropriate.\n`;
}
