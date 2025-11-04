import { createSlice, nanoid } from "@reduxjs/toolkit"

// initial State
const initialState = {
    // multiple values
    todos: [
        {
            id: 1,
            text: "Hello Kamal"
        }
    ]
}
export const todosSlice = createSlice({
    // name slice ko dena or hmaesha Name same rhega 
    name: 'todo',
    initialState,
    reducers: {
        addTodo: (state, action) => {
            const todo = {
                id: nanoid(),
                text: action.payload,
                completed: false
            }
            state.todos.push(todo)
        },
        removeTodo: (state, action) => {
            state.todos = state.todos.filter((todo) =>
                todo.id !== action.payload)
        },
        toggleTodo: (state, action) => {
            const todo = state.todos.find(todo => todo.id === action.payload)
            if (todo) {
                todo.completed = !todo.completed
            }
        },
        deleteAllTodo:(state)=>{
            state.todos = []
            // state.todos = state.todos.filter
        },
        updateTodo:(state,action)=>{
            const{id,newText} = action.payload;
            const todo = state.todos.find(todo=>todo.id === id);
            if(todo){
                todo.text = newText
            }
        }
    }

})


//export functionality sepretlly 
export const { addTodo, removeTodo, toggleTodo,deleteAllTodo,updateTodo } = todosSlice.actions
// it takes all the reducers to update the value 

export default todosSlice.reducer
// with it store will get information about all the reducers 
