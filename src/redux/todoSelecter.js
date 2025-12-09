import { createSelector } from "reselect";

export  const selectTodos = (state) => state.todos;

export const selectTodoCount = createSelector(
    [selectTodos],
    (todos)=>todos.length
);