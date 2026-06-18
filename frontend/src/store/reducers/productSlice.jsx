import { createSlice } from '@reduxjs/toolkit';


const productSlice = createSlice({

    name: 'product',
    initialState: {
        products: [],
        loading: false,
        error: null
    },
    reducers: {
        loadProduct:(state,action)=>{
            state.loading = true;
            state.error = null;
            state.products=action.payload;
        },

    }

})


export default productSlice.reducer;
export const {loadProduct} = productSlice.actions;