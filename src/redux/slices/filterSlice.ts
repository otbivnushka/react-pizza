import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type Sort = {
  text: string;
  key: 'rating' | 'title' | 'price';
};

interface FilterSliceState {
  categoryId: number;
  sort: Sort;
  searchInput: string;
}

const initialState: FilterSliceState = {
  categoryId: 0,
  sort: {
    text: 'популярности',
    key: 'rating',
  },
  searchInput: '',
};

const filterSlice = createSlice({
  name: 'filter',
  initialState,
  reducers: {
    setCategoryId(state, action: PayloadAction<number>) {
      state.categoryId = action.payload;
    },
    setSort(state, action: PayloadAction<Sort>) {
      state.sort = action.payload;
    },
    setSearchInput(state, action: PayloadAction<string>) {
      state.searchInput = action.payload;
    },
    clearSearchInput(state) {
      state.searchInput = '';
    },
  },
});

export const { setCategoryId, setSort, setSearchInput, clearSearchInput } = filterSlice.actions;
export default filterSlice.reducer;
