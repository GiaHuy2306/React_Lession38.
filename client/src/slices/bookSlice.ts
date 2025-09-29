import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

interface Book {
    id: string,
    bookName: string,
    author: string,
    year: number,
    category: string
}

interface BookState {
    books: Book[];
    status: "idle" | "pending" | "fulfilled" | "rejected";
    error: any;
}

interface createBook {
    bookName: string;
    author: string;
    year: number;
    category: string;
}

const initialState: BookState = {
    books: [],
    status: "idle",
    error: null
}

export const fetchData = createAsyncThunk (
    "books/fetchData",
    async () => {
        const res = await axios.get("http://localhost:8080/books");
        return res.data;
    }
)

export const addBook = createAsyncThunk (
    "books/addBook",
    async (newBook: createBook) => {
        const res = await axios.post("http://localhost:8080/books", newBook);
        return res.data;
    }
)

export const deleteBook = createAsyncThunk (
    "books/deleteBook",
    async (id: string) => {
        await axios.delete(`http://localhost:8080/books/${id}`);
        return id;
    }
)

export const updateBook = createAsyncThunk (
    "books/updateBook",
    async ({ id, bookName, author, year, category }: {id: string; bookName: string; author: string; year: number; category: string}) => {
        const res= await axios.put(`http://localhost:8080/books/${id}`, {
            bookName,
            author,
            year,
            category,
        })
        return res.data;
    }
)

const bookSlice = createSlice ({
    name: "book",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
        .addCase(fetchData.pending, (state) => {
            state.status = "pending";
        })
        .addCase(fetchData.fulfilled, (state, action) => {
            state.status = "fulfilled";
            state.books = action.payload;
        })
        .addCase(fetchData.rejected, (state, action) => {
            state.error = action.error.message;
        })
        .addCase(addBook.fulfilled, (state, action) => {
            state.books.push(action.payload);
        })
        .addCase(deleteBook.fulfilled, (state, action: PayloadAction<string>) => {
            state.books = state.books.filter(b => b.id !== action.payload);
        })
        .addCase(updateBook.fulfilled, (state, action) => {
            const idx = state.books.findIndex(b => b.id === action.payload.id);
            if (idx !== -1) {
                state.books[idx] = action.payload;
            }
        })
    },
})

export default bookSlice.reducer;