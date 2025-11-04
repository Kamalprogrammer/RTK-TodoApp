// import React, { useState } from 'react'
// import { useSelector, useDispatch } from 'react-redux'
// import { removeTodo, toggleTodo, deleteAllTodo, updateTodo } from '../../features/todo/todoSlice'
// import { Delete, Edit, Trash2, Check, X } from 'lucide-react'
// export default function Todos() {
//   const todos = useSelector((state) => state.todos)
//   const dispatch = useDispatch()


//   // edit option button 
//   const [editingId, setEditingId] = useState(null)
//   const [editingText, setEditingText] = useState("")

//   // 2. 

//   const handleEdit = (todo) => {
//     setEditingId(todo.id);
//     setEditingText(todo.text)
//   }
// // 6. 
//   const confermEdit = (id) => {
//     dispatch(updateTodo({ id, newText:editingText }))
//     setEditingId("");
//   }

//   return (
//     <div className="min-h-screen bg-black text-white flex flex-col items-center py-10">
//       <h1 className="text-3xl font-bold mb-6 text-red-500">📝 My Todos</h1>

//       <ul className="w-full max-w-2xl space-y-4">
//         {todos.map((el) => (
//           <li
//             key={el.id}
//             className="flex justify-between items-center bg-blue-950 text-white px-4 py-3 rounded-lg shadow-md transition-all duration-300"
//           >
//             {editingId === el.id ? <div>

//                 {/* 3. */}
//                 <input type='text'
//                   className='text-black bg-white border p-1 rounded-sm'
//                   value={editingText}
//                   onChange={(e) => setEditingText(e.target.value)}
//                 />
//               </div>
//               :
//               <div>
//                 <h2
//                   onClick={() => dispatch(toggleTodo(el.id))}
//                   className={`cursor-pointer ${el.completed ? "line-through text-gray-600" : ""}`}>
//                   {el.text}
//                 </h2>
//               </div>}


//             <div className='flex gap-4 items-center'>

//               {/* 5. */}
//               {editingId === el.id ? <div className='flex gap-3 items-center'>
//                 <Check
//                   onClick={() => confermEdit(el.id)}
//                   className="text-green-500 cursor-pointer" />

//                 <X onClick={() => setEditingId(null)} className="text-red-500 cursor-pointer" />
//               </div> :

//                 // 1.
//                 <Edit onClick={() => handleEdit(el)} />
//               }
//               <Trash2 onClick={() => dispatch(removeTodo(el.id))} />
//             </div>
//           </li>
//         ))}


//         {/* when both condition matches  */}
//         {todos.length > 1 &&
//           <button
//             onClick={() => dispatch(deleteAllTodo())}
//             className='text-red-600 bg-white font-bold rounded-xl px-5 py-2 '>
//             All Delete
//           </button>}
//       </ul>

//     </div>
//   )
// }





import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeTodo, toggleTodo, deleteAllTodo, updateTodo } from '../../features/todo/todoSlice';
import { Edit, Trash2, Check, X } from 'lucide-react'; // Make sure Delete icon is actually Trash2 as used

export default function Todos() {
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  // edit option button
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  // 2.
  const handleEdit = (todo) => {
    setEditingId(todo.id);
    setEditingText(todo.text);
  };

  // 6.
  const confermEdit = (id) => {
    dispatch(updateTodo({ id, newText: editingText })); // Retaining original newText casing from previous fix
    setEditingId(""); // Retaining original logic of "" for consistency with existing code
  };

  // --- No functional changes beyond this point, only UI updates ---

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-indigo-900 text-gray-100 flex flex-col items-center py-8 px-4 sm:px-6 lg:px-8">
      

      <ul className="w-full max-w-md space-y-4">
        {todos.length === 0 ? (
          <p className="text-center text-gray-400 text-lg mt-10">
            You don't have any todos yet!
          </p>
        ) : (
          todos.map((el) => (
            <li
              key={el.id}
              className={`flex flex-col sm:flex-row justify-between items-start sm:items-center bg-gray-800 text-white p-4 rounded-xl shadow-lg transition-all duration-300 transform hover:scale-[1.01] ${el.completed ? 'opacity-70' : ''}`}
            >
              {editingId === el.id ? (
                <div className="flex-grow mr-2">
                  <input
                    type='text'
                    className='w-full bg-gray-700 text-white border border-gray-600 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-200'
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                  />
                </div>
              ) : (
                <div className="flex-grow mr-2">
                  <h2
                    onClick={() => dispatch(toggleTodo(el.id))}
                    className={`cursor-pointer text-lg font-medium select-none ${el.completed ? "line-through text-gray-400" : "text-gray-100"}`}
                  >
                    {el.text}
                  </h2>
                </div>
              )}

              <div className='flex gap-2 sm:gap-3 items-center mt-3 sm:mt-0 sm:ml-auto'>
                {editingId === el.id ? (
                  <>
                    <button
                      onClick={() => confermEdit(el.id)}
                      className="text-green-400 hover:text-green-300 p-1 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 transition-all duration-200"
                      aria-label="Confirm edit"
                    >
                      <Check size={22} />
                    </button>
                    <button
                      onClick={() => setEditingId(null)} // This maintains the original "X" behavior to just cancel editing.
                      className="text-red-400 hover:text-red-300 p-1 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 transition-all duration-200"
                      aria-label="Cancel edit"
                    >
                      <X size={22} />
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => handleEdit(el)}
                    className="text-blue-400 hover:text-blue-300 p-1 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                    aria-label="Edit todo"
                  >
                    <Edit size={22} />
                  </button>
                )}
                <button
                  onClick={() => dispatch(removeTodo(el.id))}
                  className="text-gray-400 hover:text-red-400 p-1 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 transition-all duration-200"
                  aria-label="Delete todo"
                >
                  <Trash2 size={22} />
                </button>
              </div>
            </li>
          ))
        )}

        {todos.length > 1 && (
          <button
            onClick={() => dispatch(deleteAllTodo())}
            className='w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg mt-8 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-red-500 transform hover:scale-[1.01]'
          >
            All Delete
          </button>
        )}
      </ul>
      <p className="text-gray-500 text-sm mt-12">
        A simple todo list.
      </p>
    </div>
  );
}