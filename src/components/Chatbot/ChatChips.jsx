import React from 'react';

const SUGGESTED_CHIPS = [
    { label: "B.Tech కోర్సులు", query: "కోర్సులు మరియు సీట్ల వివరాలు చెప్పండి (Courses list)" },
    { label: "ఫీజుల వివరాలు (Fees)", query: "BTech fees entha unnay? (Fee structure details)" },
    { label: "ప్లేస్‌మెంట్లు (Placements)", query: "placements ela unnay? Highest package entha?" },
    { label: "హాస్టల్ వివరాలు (Hostel)", query: "hostel facility and yearly fee entha?" },
    { label: "అడ్మిషన్లు (Admissions)", query: "EAMCET counseling code and admissions process details" },
    { label: "కాంటాక్ట్ (Contact)", query: "college location and phone contact details" }
];

export default function ChatChips({ onSelectChip }) {
    return (
        <div className="chat-chips-area">
            {SUGGESTED_CHIPS.map(chip => (
                <div
                    key={chip.label}
                    className="chat-chip"
                    onClick={() => onSelectChip(chip.query)}
                >
                    {chip.label}
                </div>
            ))}
        </div>
    );
}
