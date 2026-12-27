import { configureStore } from "@reduxjs/toolkit";
import addToCartReducer  from "./AddtoCartSlice";



export default configureStore({
    reducer: {
       cart : addToCartReducer
    },
})