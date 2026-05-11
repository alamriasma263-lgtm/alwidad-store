import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const BASE = `${import.meta.env.VITE_SERVER_URL}/api/cart`;

export const fetchCart = createAsyncThunk(
  "cart/fetchCart",
  async (userId, thunkAPI) => {

    try {

      const res = await axios.get(
        `${BASE}/getCart/${userId}`
      );

      return res.data;

    } catch (error) {

      return thunkAPI.rejectWithValue(
        error?.response?.data || "Failed to fetch cart"
      );

    }
  }
);

export const addToCart = createAsyncThunk(
  "cart/addToCart",
  async (data, thunkAPI) => {

    try {

      const res = await axios.post(
        `${BASE}/addToCart`,
        data
      );

      return res.data;

    } catch (error) {

      return thunkAPI.rejectWithValue(
        error?.response?.data || "Failed to add item"
      );

    }
  }
);

export const decreaseCartItem = createAsyncThunk(
  "cart/decreaseCartItem",
  async (data, thunkAPI) => {

    try {

      const res = await axios.put(
        `${BASE}/decrease`,
        data
      );

      return res.data;

    } catch (error) {

      return thunkAPI.rejectWithValue(
        error?.response?.data || "Failed to decrease item"
      );

    }
  }
);

export const checkoutCart = createAsyncThunk(
  "cart/checkoutCart",
  async (data, thunkAPI) => {

    try {

      const res = await axios.post(
        `${BASE}/checkout/${data.userId}`,
        {
          location: data.location
        }
      );

      return res.data;

    } catch (error) {

      return thunkAPI.rejectWithValue(
        error?.response?.data || "Checkout failed"
      );

    }
  }
);

const cartSlice = createSlice({
  name: "cart",

  initialState: {
    items: [],
    isLoading: false,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {

    builder

      .addCase(fetchCart.pending, (state) => {
        state.isLoading = true;
      })

      .addCase(fetchCart.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })

      .addCase(fetchCart.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      .addCase(addToCart.fulfilled, (state, action) => {

        const existing = state.items.find(
          (item) =>
            item.productId === action.payload.productId
        );

        if (existing) {
          existing.quantity =
            action.payload.quantity;
        } else {
          state.items.push(action.payload);
        }

      })

      .addCase(decreaseCartItem.fulfilled, (state, action) => {
        state.items = action.payload;
      })

      .addCase(checkoutCart.fulfilled, (state) => {
        state.items = [];
      });

  },
});

export default cartSlice.reducer;