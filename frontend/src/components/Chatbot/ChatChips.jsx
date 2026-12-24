import React from 'react';
import { useSiteLanguage } from '../../context/LanguageContext';

const SUGGESTED_CHIPS = [
    { key: "chip_courses", query: "కోర్సులు మరియు సీట్ల వివరాలు చెప్పండి (Courses list)" },
    { key: "chip_fees", query: "BTech fees entha unnay? (Fee structure details)" },
    { key: "chip_placements", query: "placements ela unnay? Highest package entha?" },
    { key: "chip_hostel", query: "hostel facility and yearly fee entha?" },
    { key: "chip_admissions", query: "EAMCET counseling code and admissions process details" },
    { key: "chip_contact", query: "college location and phone contact details" }
];

export default function ChatChips({ onSelectChip }) {
    const { t } = useSiteLanguage();
    return (
        <div className="chat-chips-area">
            {SUGGESTED_CHIPS.map(chip => (
                <button
                    type="button"
                    key={chip.key}
                    className="chat-chip"
                    onClick={() => onSelectChip(chip.query)}
                >
                    {t(chip.key)}
                </button>
            ))}
        </div>
    );
}
