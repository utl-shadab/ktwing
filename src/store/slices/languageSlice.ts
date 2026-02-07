import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface LanguageState {
    lang: 'en' | 'hi';
}

const getInitialLang = (): 'en' | 'hi' => {
    if (typeof window !== 'undefined') {
        const saved = localStorage.getItem('lang');
        if (saved === 'en' || saved === 'hi') return saved;
    }
    return 'en';
};

const initialState: LanguageState = {
    lang: getInitialLang(),
};

// Basic dictionary for translations (moved from Context)
export const translations = {
    en: {
        'nav.kabaddi': 'Kabaddi',
        'nav.education': 'Education',
        'nav.about': 'About',
        'nav.community': 'Community',
        'nav.login': 'Login',
        'nav.join': 'Join Now',
        'hero.tagline': 'Baghpat\'s Goodness',
        'hero.title': 'KT Wing',
    },
    hi: {
        'nav.kabaddi': 'कबड्डी',
        'nav.education': 'शिक्षा',
        'nav.about': 'हमारे बारे में',
        'nav.community': 'समुदाय',
        'nav.login': 'लॉगिन',
        'nav.join': 'अभी जुड़ें',
        'hero.tagline': 'बागपत की अच्छाई',
        'hero.title': 'केटी विंग',
    }
};

const languageSlice = createSlice({
    name: 'language',
    initialState,
    reducers: {
        setLanguage: (state, action: PayloadAction<'en' | 'hi'>) => {
            state.lang = action.payload;
            if (typeof window !== 'undefined') {
                localStorage.setItem('lang', state.lang);
                document.documentElement.lang = state.lang;
            }
        },
        toggleLanguage: (state) => {
            state.lang = state.lang === 'en' ? 'hi' : 'en';
            if (typeof window !== 'undefined') {
                localStorage.setItem('lang', state.lang);
                document.documentElement.lang = state.lang;
            }
        },
    },
});

export const { setLanguage, toggleLanguage } = languageSlice.actions;
export default languageSlice.reducer;
