/**
 * User Personal Profile Memory System
 * Stores and manages user facts in localStorage with clean extraction guards
 */

const MEMORY_STORAGE_KEY = 'qis_user_personal_memory';

function getUserMemory() {
    try {
        const raw = localStorage.getItem(MEMORY_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : { facts: [] };
        if (!Array.isArray(parsed.facts)) parsed.facts = [];
        return parsed;
    } catch (e) {
        return { facts: [] };
    }
}

function saveUserMemory(memoryObj) {
    try {
        localStorage.setItem(MEMORY_STORAGE_KEY, JSON.stringify(memoryObj));
    } catch (e) {
        console.warn("Could not save user memory:", e);
    }
}

function extractAndSaveUserFacts(userText) {
    if (!userText || typeof userText !== 'string') return;
    const text = userText.trim();
    if (!text) return;

    const memory = getUserMemory();
    let updated = false;

    // 1. Name detection (only explicit name statements; avoids matching verbs/clauses)
    const namePatterns = [
        /(?:my name is|call me|na peru|నా పేరు)\s+([a-zA-Z\u0C00-\u0C7F]+(?:\s+[a-zA-Z\u0C00-\u0C7F]+)?)/i,
        /^(?:hi|hello|hey)?[,!\s]*(?:i am|i'm)\s+([A-Z][a-zA-Z]{1,20}(?:\s+[A-Z][a-zA-Z]{1,20})?)(?=[.,!?\s]|$)/
    ];
    const blacklistFirstWords = new Set([
        'a', 'an', 'the', 'student', 'boy', 'girl', 'qis', 'qiscet', 'college',
        'looking', 'asking', 'searching', 'studying', 'user', 'bot', 'trying',
        'interested', 'planning', 'going', 'writing', 'building', 'learning',
        'happy', 'sad', 'new', 'here', 'from', 'not', 'very', 'good', 'fine',
        'confused', 'wondering', 'having', 'doing', 'working', 'getting'
    ]);
    const stopWords = new Set(['and', 'but', 'so', 'from', 'in', 'at', 'of', 'with', 'is', 'am', 'are', 'who', 'i', 'my', 'studying', 'living', 'staying']);
    for (const pat of namePatterns) {
        const match = text.match(pat);
        if (match && match[1]) {
            const parts = match[1].trim().split(/\s+/);
            const cleaned = [];
            for (const word of parts) {
                if (stopWords.has(word.toLowerCase())) break;
                cleaned.push(word);
            }
            const candidate = cleaned.join(' ').trim();
            const firstWord = candidate.split(/\s+/)[0]?.toLowerCase() || '';
            if (candidate.length >= 2 && candidate.length <= 32 && !blacklistFirstWords.has(firstWord)) {
                memory.name = candidate;
                updated = true;
                break;
            }
        }
    }

    // 2. Branch / Course detection
    const branchPatterns = [
        /(?:my branch is|i am studying|i study|my course is|nenu|in)\s+(cse|ece|eee|civil|mechanical|mech|it|ai&ml|ai|aiml|data science|cyber security|blockchain|mba|mca|bca|b\.tech|m\.tech)\b/i,
        /\b(cse|ece|eee|civil|mech|mechanical|data science|ai&ml|aiml)\s+branch\b/i
    ];
    for (const pat of branchPatterns) {
        const match = text.match(pat);
        if (match && match[1]) {
            memory.branch = match[1].toUpperCase();
            updated = true;
            break;
        }
    }

    // 3. Location detection (stop at conjunctions/punctuation)
    const locationPatterns = [
        /(?:i am from|i live in|my hometown is|my city is|staying in)\s+([a-zA-Z\s]{3,24}?)(?=\s+(?:and|but|so|because|studying|in|at|for|to)\b|[.,!?]|$)/i
    ];
    for (const pat of locationPatterns) {
        const match = text.match(pat);
        if (match && match[1]) {
            const loc = match[1].replace(/\b(college|student|here|now)\b/gi, '').trim();
            if (loc.length >= 3 && loc.length <= 24) {
                memory.location = loc;
                updated = true;
                break;
            }
        }
    }

    // 4. EAMCET / Rank detection
    const rankPatterns = [
        /(?:my rank is|eamcet rank is|eapcet rank is|rank is|my score is)\s+(\d{1,7})\b/i
    ];
    for (const pat of rankPatterns) {
        const match = text.match(pat);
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
        const match = text.match(pat);
        if (match && match[1]) {
            const interest = match[1].trim();
            if (interest && !memory.facts.includes(interest)) {
                memory.interests = interest;
                updated = true;
                break;
            }
        }
    }

    // 6. Explicit "remember that..." capture
    const rememberPattern = /(?:remember that|note that|gurthu unchuko|gurthupettuko)\s+(.{3,120})/i;
    const remMatch = text.match(rememberPattern);
    if (remMatch && remMatch[1]) {
        const fact = remMatch[1].trim();
        if (fact && !memory.facts.includes(fact)) {
            memory.facts.push(fact);
            if (memory.facts.length > 10) memory.facts = memory.facts.slice(-10);
            updated = true;
        }
    }

    if (updated) {
        saveUserMemory(memory);
    }
}

function getUserMemoryPromptContext() {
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
