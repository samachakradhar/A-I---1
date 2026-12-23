import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { SITE_LANGUAGES, SITE_TRANSLATIONS } from '../data/siteTranslations';

const STORAGE_KEY = 'qis_site_lang';
const LanguageContext = createContext({
    siteLang: 'en',
    setSiteLang: () => {},
    t: (key) => key,
    languages: SITE_LANGUAGES,
});

export function LanguageProvider({ children }) {
    const [siteLang, setSiteLangState] = useState(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved && SITE_TRANSLATIONS[saved]) return saved;
        } catch (e) {}
        return 'en';
    });

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, siteLang);
        } catch (e) {}
        document.documentElement.setAttribute('lang', siteLang);
        document.documentElement.setAttribute('data-site-lang', siteLang);
    }, [siteLang]);

    const setSiteLang = useCallback((code) => {
        if (SITE_TRANSLATIONS[code]) {
            setSiteLangState(code);
        }
    }, []);

    const t = useCallback((key) => {
        const dict = SITE_TRANSLATIONS[siteLang] || SITE_TRANSLATIONS.en;
        return dict[key] !== undefined ? dict[key] : (SITE_TRANSLATIONS.en[key] || key);
    }, [siteLang]);

    return (
        <LanguageContext.Provider value={{ siteLang, setSiteLang, t, languages: SITE_LANGUAGES }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useSiteLanguage() {
    return useContext(LanguageContext);
}
