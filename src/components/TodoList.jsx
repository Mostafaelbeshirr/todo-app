import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';
const TodoList = ({filterTodos, toggleTodo, deleteTodo, handleOpenEdit}) => {
    return (
        <ul className="space-y-3">
            {filterTodos.map((f) => (
                <li key={f.id} 
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700
                flex items-center justify-between gap-3 p-3 rounded-2xl"
                >
                    <button 
                    onClick={() => toggleTodo(f.id)}
                    className="flex items-center gap-2 sm:gap-3 cursor-pointer flex-1 min-w-0">
                        <div className= {`w-5 h-5 flex items-center justify-center rounded-full border-2 
                        transition-all duration-300 ${
                            f.completed ? 'bg-green-500 border-green-500'
                            : 'border-blue-500'
                        }`}>
                            {f.completed && (
                                <Check size={10} 
                                className='text-white w-3 h-3'
                                />
                            )}
                        </div>
                        <span className= {`truncate text-sm sm:text-base ${
                            f.completed ? 'line-through text-green-500' : 'text-gray-800 dark:text-white'
                        }`}>
                            {f.text}
                        </span>
                    </button>
                    <div className='flex items-center flex-wrap gap-2 ml-2 sm:ml-4'>
                        <Link to={`/task/${f.id}`}
                        className='text-blue-500 hover:bg-blue-50 dark:hover:bg-gray-700
                        cursor-pointer px-2 sm:px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-300'>
                            View
                        </Link>
                        <button 
                        onClick={() => handleOpenEdit(f)}
                        className='text-yellow-500 hover:bg-yellow-50 dark:hover:bg-gray-700
                        cursor-pointer px-2 sm:px-3 py-2  rounded-lg text-xs sm:text-sm font-medium transition-all duration-300'>
                            Edit
                        </button>
                        <button 
                        onClick={() => deleteTodo(f.id)}
                        className='text-red-500 hover:bg-red-50 dark:hover:bg-gray-700
                        cursor-pointer px-2 sm:px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-300'>
                            Delete
                        </button>
                    </div>
                </li>
            ))}
        </ul>
    )
};

export default TodoList;
