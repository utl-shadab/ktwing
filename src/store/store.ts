import { configureStore } from '@reduxjs/toolkit';
import themeReducer from './slices/themeSlice';
import languageReducer from './slices/languageSlice';
import educationReducer from './slices/educationSlice';
import newsReducer from './slices/newsSlice';

export const store = configureStore({
    reducer: {
        theme: themeReducer,
        language: languageReducer,
        education: educationReducer,
        news: newsReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
