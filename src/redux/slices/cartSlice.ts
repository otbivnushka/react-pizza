import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type CartItem = {
  id: number;
  title: string;
  price: number;
  imageUrl: string;
  type: string;
  size: number;
  count: number;
};

interface CartSliceState {
  totalCount: number;
  totalPrice: number;
  items: CartItem[];
}

const initialState: CartSliceState = {
  totalCount: 0,
  totalPrice: 0,
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<CartItem>) {
      const found = state.items.find((obj) => obj.id === action.payload.id);
      if (found) {
        found.count++;
      } else {
        state.items.push({
          ...action.payload,
          count: 1,
        });
      }

      state.totalPrice = state.items.reduce((sum, obj) => (sum += obj.price * obj.count), 0);
      state.totalCount++;
    },
    plusItem(state, action: PayloadAction<number>) {
      const found = state.items.find((obj) => obj.id === action.payload);
      if (found) {
        found.count++;
        state.totalPrice = state.items.reduce((sum, obj) => (sum += obj.price * obj.count), 0);
        state.totalCount++;
      }
    },
    minusItem(state, action: PayloadAction<number>) {
      const found = state.items.find((obj) => obj.id === action.payload);
      if (found && found.count > 1) {
        found.count--;
        state.totalPrice = state.items.reduce((sum, obj) => (sum += obj.price * obj.count), 0);
        state.totalCount--;
      }
    },
    removeItem(state, action: PayloadAction<number>) {
      state.items = state.items.filter((obj) => obj.id !== action.payload);
      state.totalPrice = state.items.reduce((sum, obj) => (sum += obj.price * obj.count), 0);
      state.totalCount = state.items.reduce((sum, obj) => (sum += obj.count), 0);
    },
    clearItems(state) {
      state.items = [];
      state.totalCount = 0;
      state.totalPrice = 0;
    },
  },
});

export const { addItem, removeItem, clearItems, minusItem, plusItem } = cartSlice.actions;
export default cartSlice.reducer;
