import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../api/axios";

const initialCart = {
  items: [],
  subtotal: 0,
  totalItems: 0,
};

const initialState = {
  cart: initialCart,
  isLoading: false,
  error: null,
};

const getErrorMessage = (error) =>
  error?.response?.data?.message || error?.message || "Cart request failed";

export const fetchCart = createAsyncThunk(
  "cart/fetchCart",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get("/cart");
      return data.data.cart;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const addToCart = createAsyncThunk(
  "cart/addToCart",
  async ({ bookId, quantity = 1 }, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.post("/cart/add", {
        bookId,
        quantity,
      });
      return data.data.cart;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const updateCartItem = createAsyncThunk(
  "cart/updateCartItem",
  async ({ bookId, quantity }, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.put("/cart/update", {
        bookId,
        quantity,
      });
      return data.data.cart;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const removeCartItem = createAsyncThunk(
  "cart/removeCartItem",
  async (bookId, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.delete(`/cart/remove/${bookId}`);
      return data.data.cart;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const clearCart = createAsyncThunk(
  "cart/clearCart",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.delete("/cart/clear");
      return data.data.cart;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    resetCartError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.isLoading = false;
        state.cart = action.payload || initialCart;
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Failed to fetch cart";
      })
      .addCase(addToCart.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.isLoading = false;
        state.cart = action.payload || initialCart;
      })
      .addCase(addToCart.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Failed to add item to cart";
      })
      .addCase(updateCartItem.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateCartItem.fulfilled, (state, action) => {
        state.isLoading = false;
        state.cart = action.payload || initialCart;
      })
      .addCase(updateCartItem.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Failed to update cart item";
      })
      .addCase(removeCartItem.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(removeCartItem.fulfilled, (state, action) => {
        state.isLoading = false;
        state.cart = action.payload || initialCart;
      })
      .addCase(removeCartItem.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Failed to remove cart item";
      })
      .addCase(clearCart.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(clearCart.fulfilled, (state, action) => {
        state.isLoading = false;
        state.cart = action.payload || initialCart;
      })
      .addCase(clearCart.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Failed to clear cart";
      });
  },
});

export const { resetCartError } = cartSlice.actions;
export default cartSlice.reducer;
