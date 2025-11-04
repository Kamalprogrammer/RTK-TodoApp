// import React, { useState } from 'react'
// import { useDispatch } from 'react-redux'
// import { addTodo } from '../../features/todo/todoSlice'

// export default function AddTodo() {
//   const [input, setInput] = useState('')

//   const dispatch = useDispatch()



//   const addTodoHandler = (e) => {
//     e.preventDefault()
//     if (!input.trim()) return
//     dispatch(addTodo(input))
//     setInput('')
//   }

//   return (
//     <div className="flex justify-center items-center bg-black py-10">
//       <form
//         onSubmit={addTodoHandler}
//         className="flex gap-3 bg-red-700 p-6 rounded-xl shadow-lg w-full max-w-lg justify-center"
//       >
//         <input
//           type="text"
//           value={input}
//           placeholder="Enter your Todo Here..."
//           className="flex-1 px-4 py-3 rounded-md bg-black text-white placeholder-gray-400 border border-red-500 focus:outline-none focus:ring-2 focus:ring-red-400 transition-all duration-300"
//           onChange={(e) => setInput(e.target.value)}
//         />

//         <button
//           type="submit"
//           className="bg-black text-red-500 border border-red-500 px-5 py-3 rounded-md font-semibold hover:bg-red-600 hover:text-white transition-all duration-300"
//         >
//           Add Todo
//         </button>
//       </form>
//     </div>
//   )
// }



import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from '../../features/todo/todoSlice'
import { PlusCircle } from 'lucide-react'; // Import PlusCircle icon

export default function AddTodo() {
  const [input, setInput] = useState('')
  const dispatch = useDispatch()

  const addTodoHandler = (e) => {
    e.preventDefault()
    if (!input.trim()) {
      alert("Todo cannot be empty!"); // User-friendly alert
      return;
    }
    dispatch(addTodo(input))
    setInput('')
  }

  return (
    // The wrapper div is changed to match the overall app's background,
    // though in a real app, this component might sit inside the main app's
    // layout, so this background might be redundant. For now, it matches.
    <div className="w-full flex flex-col items-center justify-center py-8 px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl sm:text-5xl font-extrabold mb-8 leading-[5rem] text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-pink-500 tracking-tight">
        📝 My Todos
      </h1>
      <form
        onSubmit={addTodoHandler}
        className="w-full max-w-md bg-indigo-800 p-4 rounded-xl shadow-lg flex items-center space-x-3 transition-all duration-300"
      >
        <input
          type="text"
          value={input}
          placeholder="What needs to be done?" // More engaging placeholder
          className="flex-grow bg-indigo-700 text-white placeholder-gray-400 border border-indigo-600 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-200"
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => { // Added Enter key submission
            if (e.key === 'Enter') {
              addTodoHandler(e);
            }
          }}
        />

        <button
          type="submit"
          className="bg-purple-600 hover:bg-purple-700 text-white p-2 rounded-lg transition-all duration-200 shadow-md focus:outline-none focus:ring-2 focus:ring-purple-500"
          aria-label="Add new todo" // Accessibility
        >
          <PlusCircle size={24} /> {/* Using an icon for the button */}
        </button>
      </form>
    </div>
  )
}
