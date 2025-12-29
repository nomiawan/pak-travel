import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
    count:0,
    loading:false,
    posts:[]
}

export const fetchPosts = createAsyncThunk("fetchPosts",(async() => {
    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts")
        const data = await res.json()
        return data
    } catch (error) {
        console.log("error",error);
    }
}))

const CounterSlice = createSlice({
    name:"Counter",
    initialState,
    reducers:{
        increment:((state,action) => {
            state.count+=1
        }),
        decrement:((state,action) => {
            state.count-=1
        })
    },
    extraReducers:(builder) => {
        builder
        .addCase(fetchPosts.pending,(state)=> {
            state.loading=true
        })
        .addCase(fetchPosts.fulfilled,(state,action)=> {
            state.loading=false,
            state.posts =action.payload
        })
        .addCase(fetchPosts.rejected,(state,action)=> {
            state.loading=false
        })
    }
})

export const {increment,decrement} = CounterSlice.actions
export default CounterSlice.reducer