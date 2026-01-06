import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import axios from 'axios';




export interface CounterState {
    news: News[];

}

const initialState: CounterState = {
    news: [],
}

export interface News {
    author: string | null;
    title: string;
    description: string;
    content: string | null;
    urlToImage: string | null;
    url: string;
}



interface NewsResponse {
    status: string;
    totalResults: number;
    articles: News[];
}


const apiKey = import.meta.env.VITE_API_KEY;
//console.log("API KEY:", apiKey);


export const getFilteredNews = createAsyncThunk<News[], string>("getFilteredNews", async (category) => {
    const response = await axios.get<NewsResponse>(`https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${apiKey}`);
    return response.data.articles;
})

export const getAllNews = createAsyncThunk<News[]>("getAllNews", async () => {
    const response = await axios.get<NewsResponse>(`https://newsapi.org/v2/everything?q=apple&from=2025-12-28&to=2025-12-28&sortBy=popularity&apiKey=${apiKey}`);
    return response.data.articles;

})

export const newsSlice = createSlice({
    name: 'news',
    initialState,
    reducers: {

    },
    extraReducers: (builder) => {
        builder.addCase(getAllNews.fulfilled, (state, action) => {
            state.news = action.payload;
        }),
            builder.addCase(getFilteredNews.fulfilled, (state, action) => {
                state.news = action.payload;
            })

    }
})

// Action creators are generated for each case reducer function
export const { } = newsSlice.actions

export default newsSlice.reducer