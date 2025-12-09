import { createSlice } from "@reduxjs/toolkit";

const todoSlice =createSlice({
    name:"todos",
    initialState: [],
    reducers:{
        addTodo:(state,action)=>{
            state.push({id:Date.now(),text:action.payload});
        },
        editTodo:(state,action)=>{
            const {id,text}=action.payload;
            const todo = state.find((t)=> t.id === id);
            if (todo) todo.text =text;
        }
       

    }
});
export const { addTodo,editTodo } = todoSlice.actions;
export default todoSlice.reducer;