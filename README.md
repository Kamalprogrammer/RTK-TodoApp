1. Create Store of Confugure: Location jha rakhan ho wha rakho : store.js




2. Create Reducer(Slice Create Krna jinmie hmari intial state or functionality define hogi )

import createSlice, nanoid from"@reduxjs/toolkit"

const initialState = {
    todos:[{
        id:1,
        text:"hellow World'
    }]
}


export const TodoSlice = CreateSlice ({
    name: "yahaan naam kuch bhi sakte hi "
    initialState, 
    reducers:{
        addTodo:()=>{
            <!-- ye wala todo initial stste mei object ke form meijaeyag  -->
            const todo={

            }
        },
        removerTodo:()=>{},
    }
})





Actions, 
Slice 
3. Async Setup 





i want to update : 

1. firstly find kro kis todo ko edit krna hei.. 
2. ab jo todo hei..use Setinput mei update bhejo 
3. an add button ko update button mei change karo : 
    1.  ye button old text ko new text se update kr dega..
    2. 




    Combined Reducer Slice : 
    