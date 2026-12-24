import React, { useState, useRef } from 'react';
import { useSiteLanguage } from '../../context/LanguageContext';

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

function expandSingleKeywordContext(text) {
    if (!text || typeof text !== 'string') return text;
    const cleanText = text.trim().toLowerCase();

    // Direct Casual Greetings / Short Conversational phrases -> return exact text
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

export default function ChatInput({ onSubmit, isLoading, onStopGeneration }) {
    const { t } = useSiteLanguage();
    const [inputValue, setInputValue] = useState('');
    const [attachedFile, setAttachedFile] = useState(null);
    const [predictionText, setPredictionText] = useState('');
    const [fileError, setFileError] = useState('');
    const fileInputRef = useRef(null);

    const handleInputChange = (e) => {
        const val = e.target.value;
        setInputValue(val);

        const clean = val.toLowerCase().trim();
        if (!clean || clean.length < 2) {
            setPredictionText('');
            return;
        }

        const match = CHEKRO_PREDICTION_KNOWLEDGE.find(item => item.key.startsWith(clean))
            || CHEKRO_PREDICTION_KNOWLEDGE.find(item => {
                const escaped = item.key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                return new RegExp(`(^|\\s)${escaped}(\\s|$)`, 'i').test(clean);
            });
        setPredictionText(match && match.full.toLowerCase() !== clean ? match.full : '');
    };

    const applyPrediction = () => {
        if (predictionText) {
            setInputValue(predictionText);
            setPredictionText('');
        }
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        if (/\.(pdf|doc|docx|xls|xlsx|ppt|pptx|zip)$/i.test(file.name)) {
            e.target.value = '';
            setFileError(`"${file.name}" is a binary document. Please upload an image, .txt, .csv, .json, or code file.`);
            return;
        }
        setFileError('');

        const reader = new FileReader();
        const isImage = file.type.startsWith('image/');

        if (isImage) {
            reader.onload = (evt) => {
                setAttachedFile({
                    name: file.name,
                    type: file.type,
                    content: evt.target.result,
                    isImage: true
                });
            };
            reader.readAsDataURL(file);
        } else {
            reader.onload = (evt) => {
                setAttachedFile({
                    name: file.name,
                    type: file.type,
                    content: evt.target.result,
                    isImage: false
                });
            };
            reader.readAsText(file);
        }
    };

    const handleRemoveFile = () => {
        setAttachedFile(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const handleSubmit = (e) => {
        if (e) e.preventDefault();
        let query = inputValue.trim();
        if ((query || attachedFile) && !isLoading) {
            setPredictionText('');
            let uiPayload = null;
            let aiPayload = null;
            if (attachedFile) {
                if (attachedFile.isImage) {
                    const promptText = query ? expandSingleKeywordContext(query) : "Identify and analyze this image in detail. Describe all objects, text, code, diagrams, scene, or key details present accurately.";
                    aiPayload = [
                        { type: "text", text: promptText },
                        { type: "image_url", image_url: { url: attachedFile.content } }
                    ];
                    uiPayload = [
                        { type: "text", text: query || "Uploaded image" },
                        { type: "image_url", image_url: { url: attachedFile.content } }
                    ];
                } else {
                    const expandedQuery = expandSingleKeywordContext(query);
                    aiPayload = (expandedQuery ? expandedQuery + "\n\n" : "") + `[ATTACHED DOCUMENT/CODE FILE: ${attachedFile.name}]\n\`\`\`\n${attachedFile.content.slice(0, 15000)}\n\`\`\`\nPlease analyze this uploaded document/code and solve any requests or questions about it.`;
                    uiPayload = (query ? query + "\n\n" : "") + `📎 [Attached File: ${attachedFile.name}]`;
                }
            } else {
                uiPayload = query;
                aiPayload = expandSingleKeywordContext(query);
            }
            onSubmit(uiPayload, aiPayload);
            setInputValue('');
            handleRemoveFile();
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Tab' && predictionText) {
            e.preventDefault();
            applyPrediction();
        } else if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e);
        }
    };

    return (
        <div className="chat-input-area">
            {fileError && (
                <div className="file-attachment-preview" style={{ borderColor: '#f43f5e', color: '#fb7185' }}>
                    <span>⚠️ {fileError}</span>
                    <button type="button" className="file-preview-remove" onClick={() => setFileError('')} title="Dismiss">✕</button>
                </div>
            )}

            {attachedFile && (
                <div className="file-attachment-preview">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span>{attachedFile.isImage ? '🖼️' : '📄'}</span>
                        <span className="file-preview-name">{attachedFile.name}</span>
                    </div>
                    <button type="button" className="file-preview-remove" onClick={handleRemoveFile} title="Remove file">✕</button>
                </div>
            )}

            {predictionText && (
                <div className="chekro-predictive-bar">
                    <span className="chekro-predict-label">{t('chat_predict_label')}</span>
                    <button type="button" className="chekro-predict-text" onClick={applyPrediction}>{predictionText}</button>
                    <span className="chekro-predict-hint">{t('chat_predict_hint')}</span>
                </div>
            )}

            <form className="chat-input-form" onSubmit={handleSubmit}>
                <input
                    type="file"
                    ref={fileInputRef}
                    style={{ display: 'none' }}
                    onChange={handleFileChange}
                    accept="image/*,.txt,.md,.json,.csv,.js,.ts,.jsx,.tsx,.py,.html,.css,.sql,.cpp,.c,.java"
                />
                <button
                    type="button"
                    className="chat-upload-btn"
                    onClick={() => fileInputRef.current && fileInputRef.current.click()}
                    title="Upload Image, Document or Code file"
                    aria-label="Upload image, document or code file"
                >
                    📎
                </button>
                <input
                    className="chat-text-input"
                    type="text"
                    placeholder={t('chat_placeholder')}
                    value={inputValue}
                    onChange={handleInputChange}
                    onKeyDown={handleKeyDown}
                    disabled={isLoading}
                    autoComplete="off"
                    enterKeyHint="send"
                />
                {isLoading ? (
                    <button
                        className="chat-send-btn chat-stop-btn"
                        type="button"
                        onClick={onStopGeneration}
                        title="Click to stop answering immediately"
                        aria-label="Stop response"
                    >
                        <svg className="icon-svg" style={{ width: '1.1rem', height: '1.1rem' }} viewBox="0 0 24 24" aria-hidden="true">
                            <rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"></rect>
                        </svg>
                    </button>
                ) : (
                    <button
                        className="chat-send-btn"
                        type="submit"
                        disabled={!inputValue.trim() && !attachedFile}
                        title="Send message"
                        aria-label="Send message"
                    >
                        <svg className="icon-svg" style={{ width: '1.1rem', height: '1.1rem' }} viewBox="0 0 24 24" aria-hidden="true">
                            <line x1="22" y1="2" x2="11" y2="13"></line>
                            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                        </svg>
                    </button>
                )}
            </form>
            <div className="chat-disclaimer">{t('chat_disclaimer')}</div>
        </div>
    );
}
