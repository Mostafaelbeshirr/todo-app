import { Search } from 'lucide-react';
import TodoInput from '../components/TodoInput';
import { useState, useMemo } from 'react';
import TodoList from '../components/TodoList';
function Home({addTodo, todos, toggleTodo, deleteTodo, handleOpenEdit}) {
    const [search, setSearch] = useState('')
    const [filter, setFilter] = useState('all')
    const filterTodos = useMemo(() => {
        return todos.filter(todo => {
            if(filter === 'active') return !todo.completed
            if(filter === 'completed') return todo.completed
            return true
        })
        .filter(todo => 
            (todo.text || '').toLowerCase().includes(search.toLowerCase())
        )
    }, [todos, filter, search])
    return (
        <section className='w-full max-w-xl mx-auto px-3 sm:px-5 pb-24 sm:pb-10 mt-6 sm:mt-10 space-y-5'>
            <div className='relative'>
                <Search size={20}
                className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400'/>
                <input type="text" 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder='Search tasks...'
                className='w-full h-12 sm:h-14 pl-10 pr-5 outline-none bg-white dark:bg-gray-800 
                rounded-2xl text-sm sm:text-base border border-gray-300 dark:border-gray-700 
                text-gray-900 dark:text-white focus:border-blue-500 transition-all duration-300'
                />
            </div>
            <TodoInput addTodo = {addTodo}/>
            <div className='flex items-center justify-center flex-wrap gap-3'>
                {['all', 'active', 'completed'].map(f => (
                    <button key={f} 
                    onClick={() => setFilter(f)}
                    className= {`px-4 py-2 rounded-2xl text-sm font-medium capitalize
                    cursor-pointer transition-all duration-300 ${
                        filter === f ? 'bg-white dark:bg-zinc-700 text-blue-600 dark:text-white shadow-md' 
                        : 'text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white'
                    }`}
                    >
                        {f}
                    </button>
                ))}
            </div>
            {filterTodos.length === 0 ? (
                <p className='text-center text-gray-500'>No tasks found</p>
            ) : (
                <TodoList 
                filterTodos = {filterTodos} 
                toggleTodo = {toggleTodo}
                deleteTodo = {deleteTodo}
                handleOpenEdit = {handleOpenEdit}
                />
            )}
        </section>
    )
}
export default Home;
