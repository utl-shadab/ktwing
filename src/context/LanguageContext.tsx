"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "hi";

interface LanguageContextType {
    lang: Language;
    toggleLanguage: () => void;
    t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<string, Record<Language, string>> = {
    // Navigation
    "nav.kabaddi": { en: "Kabaddi", hi: "कबड्डी" },
    "nav.education": { en: "Education", hi: "शिक्षा" },
    "nav.about": { en: "About", hi: "हमारे बारे में" },
    "nav.community": { en: "Community", hi: "समुदाय" },
    "nav.login": { en: "Login", hi: "लॉगिन" },
    "nav.join": { en: "Join Now", hi: "अभी जुड़ें" },

    // Home
    "hero.tagline": { en: "Goodness of Baghpat, Welfare of the People", hi: "बागपत की अच्छाई में जनता की भलाई" },
    "hero.enter": { en: "Enter The Arena", hi: "मैदान में उतरें" },
    "hero.scroll": { en: "Scroll to Explore", hi: "नीचे स्क्रॉल करें" },

    // Sections
    "sec.spirituality": { en: "Spirituality", hi: "अध्यात्मिकता" },
    "sec.spirituality.desc": { en: "Rooted in regular practice, meditation, and inner peace.", hi: "नियमित अभ्यास, ध्यान और आंतरिक शांति में निहित।" },
    "sec.sports": { en: "Sports", hi: "खेल" },
    "sec.sports.desc": { en: "Building strength, discipline, and national pride through Kabaddi.", hi: "कबड्डी के माध्यम से शक्ति, अनुशासन और राष्ट्रीय गौरव का निर्माण।" },
    "sec.empowerment": { en: "Empowerment", hi: "सशक्तिकरण" },
    "sec.empowerment.desc": { en: "Uplifting the community through education and equal opportunity.", hi: "शिक्षा और समान अवसर के माध्यम से समुदाय का उत्थान।" },
    "sec.updates": { en: "Recent Activities", hi: "ताज़ा गतिविधियां" },

    // News
    "news.1.title": { en: "Kumbh Jal-Prasad Distribution", hi: "कुंभ जल-प्रसाद का निशुल्क वितरण" },
    "news.1.desc": { en: "Reaching every household in Baghpat after Jalabhishek.", hi: "जलाभिषेक के बाद बागपत के घर-घर पहुंच रहा प्रसाद।" },
    "news.2.title": { en: "League Champions: Shahpur Badoli", hi: "विजेता: साहपुर बड़ौली" },
    "news.2.desc": { en: "Exclusive interview with the Baghpat Kabaddi League winners.", hi: "बागपत कबड्डी लीग की विजेता टीम के साथ खास बातचीत।" },
    "news.3.title": { en: "Trilok Chand Tyagi Visit", hi: "त्रिलोक चंद त्यागी का दौरा" },
    "news.3.desc": { en: "RLD General Secretary graces the league inauguration.", hi: "लीग उद्घाटन पर मुख्य अतिथि का स्वागत।" },

    // Footer
    "footer.mission": { en: "Revolutionizing Sports & Education.", hi: "खेल और शिक्षा में क्रांति।" },
    "footer.rights": { en: "All rights reserved.", hi: "सर्वाधिकार सुरक्षित।" },
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [lang, setLang] = useState<Language>("en");

    useEffect(() => {
        const saved = localStorage.getItem("lang") as Language;
        if (saved) setLang(saved);
    }, []);

    const toggleLanguage = () => {
        const newLang = lang === "en" ? "hi" : "en";
        setLang(newLang);
        localStorage.setItem("lang", newLang);
    };

    const t = (key: string) => {
        return translations[key]?.[lang] || key;
    };

    return (
        <LanguageContext.Provider value={{ lang, toggleLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) throw new Error("useLanguage must be used within LanguageProvider");
    return context;
};
