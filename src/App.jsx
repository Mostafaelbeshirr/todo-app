import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Navbar from "./components/Navbar"
import AddTask from "./pages/AddTask"
import SignIn from "./pages/SignIn"
import SignUp from "./pages/SignUp"
import ThemeProvider from "./context/ThemeProvider"
import { useState, useEffect } from "react"
import EditTodoModal from "./components/EditTodoModal"
import TaskDetails from "./pages/TaskDetails"
const App = () => {
  const [todos, setTodos] = useState(() => {
    try{
      return JSON.parse(localStorage.getItem('todos')) || []
    } catch{
      return []
    }
  })
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])
  function addTodo(text){
    setTodos((prev) => [
      ...prev, {id: Date.now(), text, completed: false}
    ])
  }
  function toggleTodo(id){
    setTodos((prev) => prev.map((todo) => 
      todo.id === id ? {...todo, completed: !todo.completed} : todo
    ))
  }
  function editTodo(id, newtext){
    setTodos((prev) => prev.map((t) => 
      t.id === id ? {...t, text: newtext} : t
    ))
  }
  function deleteTodo(id){
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }
  const [editTodoData, setEditTodoData] = useState(null)
  const [openEditModal, setOpenEditModal] = useState(false)
  function handleOpenEdit(todo){
    setEditTodoData(todo)
    setOpenEditModal(true)
  }
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900 text-black dark:text-white pt-16">
          <Navbar />
          <EditTodoModal 
          key={editTodoData?.id}
          open={openEditModal}
          onClose={() => setOpenEditModal(false)}
          editTodoData={editTodoData}
          editTodo={editTodo}
          />
          <Routes>
            <Route path="/" element={
              <Home 
              todos = {todos}
              addTodo = {addTodo}
              toggleTodo = {toggleTodo}
              deleteTodo = {deleteTodo}
              handleOpenEdit = {handleOpenEdit}
              />} />
            <Route path="/task/:id" element={<TaskDetails 
            todos={todos}
            />}/>
            <Route path="/add" element={<AddTask 
            addTodo ={addTodo}
            />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<SignUp />} />
          </Routes>
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App
