import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Article, newsData } from '@/data/newsData';

interface NewsState {
    articles: Article[];
    filteredArticles: Article[];
    currentCategory: string;
    loading: boolean;
    error: string | null;
}

const initialState: NewsState = {
    articles: newsData, // Initialize with mock data
    filteredArticles: newsData,
    currentCategory: 'All',
    loading: false,
    error: null,
};

const newsSlice = createSlice({
    name: 'news',
    initialState,
    reducers: {
        setCategory: (state, action: PayloadAction<string>) => {
            state.currentCategory = action.payload;
            if (action.payload === 'All') {
                state.filteredArticles = state.articles;
            } else {
                state.filteredArticles = state.articles.filter(
                    (article) => article.category === action.payload
                );
            }
        },
        fetchLatestNews: (state) => {
            // Simulating a refresh or fetch
            state.loading = false;
        },
        searchNews: (state, action: PayloadAction<string>) => {
            const query = action.payload.toLowerCase();
            state.currentCategory = 'Search Results';
            state.filteredArticles = state.articles.filter(
                (article) =>
                    article.title.toLowerCase().includes(query) ||
                    article.excerpt.toLowerCase().includes(query)
            );
        }
    },
});

export const { setCategory, fetchLatestNews, searchNews } = newsSlice.actions;
export default newsSlice.reducer;
