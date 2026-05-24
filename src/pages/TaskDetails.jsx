import { useParams, useNavigate } from "react-router-dom";
const TaskDetails = ({todos}) => {
    const {id} = useParams()
    const navigate = useNavigate()
    const todo = todos.find((t) => t.id === Number(id))
    return (
        <section 
        className="min-h-screen flex items-start justify-center px-3 sm:px-4 pt-10 sm:pt-16 pb-6 bg">
            <div 
            className="w-full max-w-lg mx-auto bg-white dark:bg-gray-900 rounded-2xl border border-gray-200
            dark:border-gray-800">
                <div 
                className="p-4 sm:p-6 space-y-6">
                    <div>
                        <p 
                        className="text-gray-500 dark:text-gray-400 mb-2 text-sm font-medium">
                            Title
                        </p>
                        <div 
                        className="w-full bg-gray-100 dark:bg-gray-800 px-4 sm:px-5 py-3 sm:py-4 
                        text-gray-800 dark:text-white text-sm sm:text-base rounded-2xl"
                        >
                        {todo.text}
                        </div>
                    </div>
                    <div>
                        <p 
                        className="text-gray-500 dark:text-gray-400 text-sm font-medium">
                            Status
                        </p>
                        <div 
                        className={`inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold ${ 
                            todo.completed ? `bg-green-100 dark:bg-green-900/40
                            text-green-700 dark:text-green-400` 
                            : `bg-yellow-100 dark:bg-yellow-900/40 text-yellow-700 dark:text-yellow-400`
                        }`}>
                            {todo.completed ? 'Completed' : 'Active'}
                        </div>
                    </div>
                    <div className="flex justify-end">
                        <button 
                        onClick={() => navigate('/')}
                        className="w-full sm:w-auto bg-blue-500 hover:bg-blue-600 px-6 sm:px-8 py-3 rounded-2xl
                        text-sm sm:text-base text-white font-medium cursor-pointer transition-all duration-300"
                        >
                            OK
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
};

export default TaskDetails;
