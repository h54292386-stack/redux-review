import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { selectTodoCount, selectTodos } from "./redux/todoSelecter";
import { addTodo, deleteTodo } from "./redux/todoSlice";


export default function App(){

  const[text,setText]=useState("");
  
  const todos = useSelector(selectTodos);
  const dispatch =useDispatch();
  
  const handleSubmit = () =>{
    if(!text.trim()) return;

    if(text){
      dispatch(addTodo(text));
    }
    setText("");
  };

  return(
    <div>
      <h1>Todo list</h1>
      <input 
      value={text}
      onChange={(e)=>setText(e.target.value)}
      placeholder="enter task"
      />
      <button onClick={handleSubmit}>add task</button>
      <ul>
        {todos.map((todo)=>
        <li key={todo.id}>
         {todo.text}{""}
         <button onClick={()=> dispatch(deleteTodo(todo.id))}>delect</button>
        </li>)}
      </ul>
    </div>
  )
}