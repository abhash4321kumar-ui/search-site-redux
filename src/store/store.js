import { createAsyncThunk } from "@reduxjs/toolkit";
import { configureStore } from '@reduxjs/toolkit';
import myslice1value from "./features/searchslice.js";

export const store = configureStore({
    reducer:{
        search: myslice1value
    }
})