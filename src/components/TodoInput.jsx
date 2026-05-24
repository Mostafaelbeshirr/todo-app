import { useState } from "react";
const TodoInput = ({addTodo}) => {
    const [input, setInput] = useState('')
    function handleAdd(){
        if(!input.trim()) return
        addTodo(input.trim())
        setInput('')
    }
    return (
        <div className="flex flex-col sm:flex-row gap-3">
            <input type="text"
            value={input} 
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
            placeholder="Add a new task" 
            className="w-full h-12 sm:h-14 px-5 outline-none bg-white dark:bg-gray-800 rounded-2xl
            border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-white
            text-sm sm:text-base focus:border-blue-500 transition-all duration-300"
            />
            <button 
            onClick={handleAdd}
            className=" bg-blue-600 hover:bg-blue-700 px-5 h-12 sm:h-14 rounded-2xl
            text-white font-medium text-sm sm:text-base
            cursor-pointer transition-all duration-300"
            >
                Add
            </button>
        </div>
    )
};

export default TodoInput;
