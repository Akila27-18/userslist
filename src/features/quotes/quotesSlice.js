import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Async thunk to fetch quotes (fake quotes from JSONPlaceholder)
export const fetchQuote = createAsyncThunk("quotes/fetchQuote", async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const data = await res.json();
  // pick a random post as a quote
  const randomIndex = Math.floor(Math.random() * data.length);
  return data[randomIndex];
});

const quotesSlice = createSlice({
  name: "quotes",
  initialState: {
    quote: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchQuote.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchQuote.fulfilled, (state, action) => {
        state.loading = false;
        state.quote = action.payload;
      })
      .addCase(fetchQuote.rejected, (state, action) => {
        state.loading = false;
        state.error = "Failed to fetch quote";
      });
  },
});

export default quotesSlice.reducer;
