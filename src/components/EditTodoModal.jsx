import { useState } from "react";
import { X } from "lucide-react";
const EditTodoModal = ({open, onClose, editTodoData, editTodo}) => {
    const [text, setText] = useState(editTodoData?.text || '')
    function handleSave(){
        const value = text.trim()
        if(!value) return
        editTodo(editTodoData.id, value)
        onClose()
    }
    if(!open) return null
    return (
        <div 
        onClick={onClose}
        className="fixed inset-0 flex items-center justify-center p-3 bg-black/40 backdrop-blur-sm sm:p-4 z-50">
            <div 
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md mx-auto bg-white dark:bg-gray-900 border border-gray-200
            dark:border-gray-800 rounded-2xl overflow-hidden">
                <div className="flex items-center justify-between px-4 sm:px-5 py-4 border-b border-gray-200
                dark:border-gray-800">
                    <h2 
                    className="text-gray-800 dark:text-white text-base sm:text-lg font-semibold">
                        Edit Task
                    </h2>
                    <button 
                    className="hover:bg-gray-100 dark:hover:bg-gray-800 px-3 py-2 rounded-xl text-sm
                    cursor-pointer transition-all duration-300"
                    onClick={onClose}
                    >
                        <X size={20}/>
                    </button>
                </div>
                <div className="p-4 sm:p-5">
                    <input type="text" 
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSave()}
                    className="w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700
                    text-gray-800 dark:text-white outline-none text-sm sm:text-base rounded-2xl
                    px-4 sm:px-5 py-3 focus:border-blue-500 transition-all duration-300"
                    />
                    <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 mt-6">
                        <button 
                        onClick={onClose}
                        className="w-full sm:w-auto border border-gray-300 dark:border-gray-700 px-5 py-3
                        hover:bg-gray-100 dark:hover:bg-gray-800 text-sm sm:text-base rounded-2xl
                        cursor-pointer transition-all duration-300"
                        >
                            Cancel
                        </button>
                        <button 
                        onClick={handleSave}
                        className="w-full sm:w-auto bg-blue-500 hover:bg-blue-600 dark:bg-gray-800 
                        px-5 py-3 text-sm sm:text-base text-white font-medium rounded-2xl cursor-pointer
                        transition-all duration-300"
                        >
                            Save
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
};

export default EditTodoModal;
