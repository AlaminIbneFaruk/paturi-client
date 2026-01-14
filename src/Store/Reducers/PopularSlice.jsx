import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  value: [],
};
export const popularSlice = createSlice({
  name: "popular",
  initialState,
  reducers: {
    getPopularItems: (state, action) => {
      state.value = action.payload;
    },
    LoadMoreItems: (state, action) => {
      state.value = action.payload;
    },
    removeItems:(state)=>{
      state.value=[]
    }
  },
});
export const { getPopularItems, LoadMoreItems,removeItems } = popularSlice.actions;
export default popularSlice.reducer;
