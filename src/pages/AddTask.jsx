import { useState } from "react";
import { useNavigate } from "react-router-dom";
const AddTask = ({addTodo}) => {
    const [text, setText] = useState('')
    const navigate = useNavigate()
    function handleSubmit(){
        const value = text.trim()
        if(!value) return
        addTodo(value)
        setText('')
        navigate('/')
    }
    return (
        <section className="min-h-screen flex items-start justify-center w-full sm:w-auto px-5 sm:px-6
        py-3 text-sm sm:text-base"
        >
            <div 
            className="w-full max-w-lg bg-white dark:bg-gray-900 rounded-2xl border
            border-gray-200 dark:border-gray-800">
                <div 
                className="border-b border-b-gray-200 dark:border-gray-800 px-4 sm:px-5 py-4"
                >
                    <h2 
                    className="text-gray-800 dark:text-white text-base sm:text-xl font-bold">
                        Add Task
                    </h2>
                </div>
                <form 
                onSubmit={(e) => e.preventDefault()}
                className="p-4 sm:p-6">
                    <input type="text" 
                    value={text}
                    onChange={(e) => setText(e.target.value)} 
                    onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                    placeholder="Enter your task"
                    className="w-full bg-gray-50 dark:bg-gray-800 px-4 sm:px-5 py-3 sm:py-4 text-sm
                    sm:text-base rounded-2xl border border-gray-300 dark:border-gray-700 outline-none
                    text-gray-800 dark:text-white focus:border-blue-500 transition-all duration-300"
                    />
                    <div 
                    className="flex flex-col-reverse sm:flex-row justify-end gap-3 mt-6">
                        <button type="button"
                        onClick={() => navigate('/')}
                        className="w-full sm:w-auto border border-gray-300 dark:border-gray-700 rounded-2xl
                        hover:bg-gray-100 dark:hover:bg-gray-800 text-sm sm:text-base px-5 sm:px-6 py-3
                        cursor-pointer transition-all duration-300"
                        >
                            Cancel
                        </button>
                        <button type="submit"
                        onClick={handleSubmit}
                        className="w-full sm:w-auto bg-blue-500 hover:bg-blue-600 px-5 sm:px-6 py-3 rounded-2xl
                        text-sm sm:text-base text-white font-medium cursor-pointer transition-all duration-300"
                        >
                            Add Task
                        </button>
                    </div>
                </form>
            </div>
        </section>
    )
};

export default AddTask;
