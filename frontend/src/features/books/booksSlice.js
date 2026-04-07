import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../api/axios";

const initialState = {
  books: [],
  pagination: {
    totalBooks: 0,
    totalPages: 0,
    currentPage: 1,
    limit: 12,
  },
  isLoading: false,
  error: null,
};

const getErrorMessage = (error) =>
  error?.response?.data?.message || error?.message || "Failed to fetch books";

export const fetchBooks = createAsyncThunk(
  "books/fetchBooks",
  async (params = {}, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get("/books", { params });
      return data.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const fetchBookDetail = createAsyncThunk(
  "books/fetchBookDetail",
  async (bookId, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(`/books/${bookId}`);
      return data.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

const booksSlice = createSlice({
  name: "books",
  initialState: {
    ...initialState,
    selectedBook: null,
    isLoadingDetail: false,
    detailError: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBooks.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchBooks.fulfilled, (state, action) => {
        state.isLoading = false;
        state.books = action.payload.books || [];
        state.pagination = action.payload.pagination || initialState.pagination;
      })
      .addCase(fetchBooks.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Failed to fetch books";
      })
      .addCase(fetchBookDetail.pending, (state) => {
        state.isLoadingDetail = true;
        state.detailError = null;
      })
      .addCase(fetchBookDetail.fulfilled, (state, action) => {
        state.isLoadingDetail = false;
        state.selectedBook = action.payload.book;
      })
      .addCase(fetchBookDetail.rejected, (state, action) => {
        state.isLoadingDetail = false;
        state.detailError = action.payload || "Failed to fetch book details";
      });
  },
});

export default booksSlice.reducer;
