import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';

type Pizza = {
  id: number;
  title: string;
  imageUrl: string;
  price: number;
  sizes: number[];
  types: number[];
};

enum Status {
  LOADING = 'loading',
  SUCCESS = 'success',
  ERROR = 'error',
}

interface PizzaSliceState {
  items: Pizza[];
  status: Status;
}

const initialState: PizzaSliceState = {
  items: [],
  status: Status.LOADING,
};

type FetchPizzaArgs = {
  selectedSort: string;
  activeCategoryIndex: number;
};

export const fetchPizza = createAsyncThunk<Pizza[], FetchPizzaArgs>(
  'pizza/fetchPizza',
  async (params: FetchPizzaArgs) => {
    const { selectedSort, activeCategoryIndex } = params;

    const res = await axios.get<Pizza[]>(
      `https://6877bb66dba809d901f0b2a6.mockapi.io/api/pizza/?${
        activeCategoryIndex ? `category=${activeCategoryIndex}&` : ''
      }sortBy=${selectedSort}&order=desc`
    );

    return res.data;
  }
);

const pizzaSlice = createSlice({
  name: 'pizza',
  initialState,
  reducers: {
    setItems(state, action) {
      state.items = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPizza.pending, (state) => {
        state.status = Status.LOADING;
        state.items = [];
      })
      .addCase(fetchPizza.fulfilled, (state, action: PayloadAction<Pizza[]>) => {
        state.items = action.payload;
        state.status = Status.SUCCESS;
      })
      .addCase(fetchPizza.rejected, (state) => {
        state.status = Status.ERROR;
        state.items = [];
      });
  },
});

export const { setItems } = pizzaSlice.actions;
export default pizzaSlice.reducer;
