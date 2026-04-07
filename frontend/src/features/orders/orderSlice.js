import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../api/axios";

const initialState = {
  orders: [],
  selectedOrder: null,
  isLoading: false,
  error: null,
  checkoutSuccess: false,
};

const getErrorMessage = (error) =>
  error?.response?.data?.message || error?.message || "Order request failed";

export const checkoutOrder = createAsyncThunk(
  "orders/checkoutOrder",
  async (payload, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.post("/orders/checkout", payload);
      return data.data.order;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const fetchMyOrders = createAsyncThunk(
  "orders/fetchMyOrders",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get("/orders/my-orders");
      return data.data.orders;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const fetchOrderById = createAsyncThunk(
  "orders/fetchOrderById",
  async (orderId, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(`/orders/${orderId}`);
      return data.data.order;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

const orderSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    resetCheckoutState: (state) => {
      state.error = null;
      state.checkoutSuccess = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyOrders.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchMyOrders.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orders = action.payload || [];
      })
      .addCase(fetchMyOrders.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Failed to fetch orders";
      })
      .addCase(fetchOrderById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.selectedOrder = null;
      })
      .addCase(fetchOrderById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedOrder = action.payload || null;
      })
      .addCase(fetchOrderById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Failed to fetch order";
      })
      .addCase(checkoutOrder.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.checkoutSuccess = false;
      })
      .addCase(checkoutOrder.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedOrder = action.payload;
        state.orders = action.payload
          ? [action.payload, ...state.orders]
          : state.orders;
        state.checkoutSuccess = true;
      })
      .addCase(checkoutOrder.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Checkout failed";
        state.checkoutSuccess = false;
      });
  },
});

export const { resetCheckoutState } = orderSlice.actions;
export default orderSlice.reducer;
