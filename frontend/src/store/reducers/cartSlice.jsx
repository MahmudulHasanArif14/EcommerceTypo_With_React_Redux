import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
    reducers: {
      
        // always here we have to write the synchronous code because the reducers are pure functions and they should not have any side effects
        loadItems: (state, action) => {
            // here we can't call the api because the reducers are pure functions and they should not have any side effects but we can update the state based on the action payload
      state.loading = true;
      state.error = null;
      state.items = action.payload;
    },
  },
});

export default cartSlice.reducer;
export const { loadItems } = cartSlice.actions;
