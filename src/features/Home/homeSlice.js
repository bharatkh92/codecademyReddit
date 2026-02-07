import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { popular } from "./../../mock/popular";

export const loadHome = createAsyncThunk(
    'home/loadHome',
    async () => {
        const data = popular;
        return data;
    }
)

export const homeSlice = createSlice({
    name: 'home',
    initialState: {
        posts: [],
        before: undefined,
        after: undefined,
        isLoading: false,
        hasError: false,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(loadHome.pending, (state) => {
                state.isLoading = true;
                state.hasError = false;
            })
            .addCase(loadHome.fulfilled, (state, action) => {
                state.isLoading = false;
                state.hasError = false;
                state.posts = action.payload.data.children;
                state.after = action.payload.data.after;
            })
            .addCase(loadHome.rejected, (state) => {
                state.isLoading = false;
                state.hasError = true;
            })
    }
})

export const postsSelector = state => state.home.posts;
export const afterSelector = state => state.home.after;
export const beforeSelector = state => state.home.before;