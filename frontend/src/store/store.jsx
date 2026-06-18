import { configureStore } from '@reduxjs/toolkit'
import userSlice from './reducers/userSlice';
import productSlice from './reducers/productSlice';
import cartSlice from './reducers/cartSlice';



const store = configureStore({

    reducer: {
        // Add your reducers here
        user: userSlice,
        product: productSlice,
        cart: cartSlice,
    },

})

export default store;
