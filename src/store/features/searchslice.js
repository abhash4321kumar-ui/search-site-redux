import { createAsyncThunk } from "@reduxjs/toolkit"

import { createSlice } from "@reduxjs/toolkit";

const savedCollection = JSON.parse(localStorage.getItem('collection')) || []

export const myslice1 = createSlice({
    name: 'search slice',
    initialState: {
        query: '',
        activetab: 'photos',
        results: [],
        loading: false,
        error: null,
        colresults: savedCollection  // app start hote hi purana data load
    },
    reducers: {
        userquery: (state, action) => {
            state.query = action.payload
        },
        useractivetab: (state, action) => {
            state.activetab = action.payload
        },
        userresults: (state, action) => {
            state.results = action.payload
            state.loading = false
        },
        userloading: (state) => {
            state.loading = true
            state.error = null
        },
        usererror: (state, action) => {
            state.error = action.payload
            state.loading = false
        },
        clearresults: (state) => {
            state.results = []
        },
        // Item add karo - duplicate check ke saath
        addtocollection: (state, action) => {
            const exists = state.colresults.some(item => item.id === action.payload.id)
            if (!exists) {
                state.colresults.push(action.payload)
                localStorage.setItem('collection', JSON.stringify(state.colresults))
            }
        },
        // Item remove karo - turant
        removefromcollection: (state, action) => {
            state.colresults = state.colresults.filter(item => item.id !== action.payload)
            localStorage.setItem('collection', JSON.stringify(state.colresults))
        }
    }
})

export const {
    userquery, useractivetab, userresults,
    userloading, usererror, clearresults,
    addtocollection, removefromcollection
} = myslice1.actions

export default myslice1.reducer