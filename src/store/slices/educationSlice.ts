import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Mock User Interface
export interface User {
    id: string;
    name: string;
    email: string;
    avatar?: string;
    isAuthenticated: boolean;
    enrolledCourses: string[]; // List of Course IDs
    completedCourses: string[]; // List of Course IDs marked as complete
    watchHistory: { courseId: string; timestamp: number }[]; // Track last watched
}

interface EducationState {
    user: User;
}

const initialState: EducationState = {
    user: {
        id: 'guest_123',
        name: 'Guest User',
        email: 'guest@example.com',
        isAuthenticated: false, // Default to false, toggle to true for testing
        enrolledCourses: [],
        completedCourses: [],
        watchHistory: [],
    },
};

const educationSlice = createSlice({
    name: 'education',
    initialState,
    reducers: {
        login: (state, action: PayloadAction<{ name: string; email: string }>) => {
            state.user.isAuthenticated = true;
            state.user.name = action.payload.name;
            state.user.email = action.payload.email;
        },
        logout: (state) => {
            state.user.isAuthenticated = false;
        },
        enrollCourse: (state, action: PayloadAction<string>) => {
            if (!state.user.enrolledCourses.includes(action.payload)) {
                state.user.enrolledCourses.push(action.payload);
            }
        },
        markCourseComplete: (state, action: PayloadAction<string>) => {
            if (!state.user.completedCourses.includes(action.payload)) {
                state.user.completedCourses.push(action.payload);
            }
        },
        addToHistory: (state, action: PayloadAction<string>) => {
            // Remove existing entry if any
            state.user.watchHistory = state.user.watchHistory.filter(h => h.courseId !== action.payload);
            // Add to front
            state.user.watchHistory.unshift({ courseId: action.payload, timestamp: Date.now() });
        }
    },
});

export const { login, logout, enrollCourse, markCourseComplete, addToHistory } = educationSlice.actions;
export default educationSlice.reducer;
