
import { useState } from 'react'
import './App.css'
import Navbar from './navbar.jsx'

function App() {
  const [todo, settodo] = useState("")
  const [todos, settodos] = useState([])
  
  const handlechange = (e) => {
    settodo(e.target.value)
  }
  
  const handleadd = () => {
    if (todo.trim() !== "") {
      settodos([...todos, { id: Date.now(), todo: todo, iscompleted: false }])
      settodo("")
    }
  }
  
  const handledelete = (id) => {
    settodos(todos.filter(item => item.id !== id))
  }
  
  const handledit = (id) => {
    const updatedTodos = todos.map(item => {
      if (item.id === id) {
        return { ...item, iscompleted: !item.iscompleted }
      }
      return item
    })
    settodos(updatedTodos)
  }
  
  const handlecheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item => {
      return item.id === parseInt(id);
    })
    let newtodos = [...todos];
    newtodos[index].iscompleted = e.target.checked;
    settodos(newtodos)
  }
  
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="container max-w-4xl p-6 mx-auto">
          <div className="my-8 text-center">
            <h1 className="mb-2 text-5xl font-bold text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text">
              Task Manager
            </h1>
            <p className="text-gray-300">Organize your tasks with style</p>
          </div>
          
          <div className="p-8 mb-8 border shadow-2xl bg-white/10 backdrop-blur-lg rounded-2xl border-white/20">
            <div className="flex flex-col gap-4 sm:flex-row">
              <input 
                onChange={handlechange} 
                value={todo} 
                type="text" 
                placeholder="Add a new task..."
                className="flex-1 px-4 py-3 text-white placeholder-gray-300 transition-all duration-300 border bg-white/20 border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
              />
              <button 
                onClick={handleadd} 
                className="px-6 py-3 font-bold text-white transition-all duration-300 transform shadow-lg bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl hover:from-purple-600 hover:to-pink-600 hover:scale-105 hover:shadow-purple-500/25"
              >
                Add Task
              </button>
            </div>
          </div>
          
          <div className="space-y-4">
            <h2 className="mb-4 text-2xl font-bold text-white">Your Tasks</h2>
            {todos.length === 0 ? (
              <div className="py-12 text-center">
                <div className="mb-4 text-6xl">📝</div>
                <p className="text-lg text-gray-400">No tasks yet. Add your first task above!</p>
              </div>
            ) : (
              todos.map((item, index) => (
                <div 
                  key={item.id} 
                  className="group flex items-center gap-4 p-4 bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-[1.02]"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <input 
                    type="checkbox" 
                    checked={item.iscompleted} 
                    onChange={() => handledit(item.id)} 
                    className="w-5 h-5 text-purple-500 transition-all duration-300 bg-transparent border-2 border-purple-400 rounded cursor-pointer focus:ring-2 focus:ring-purple-400"
                  />
                  <div className={`flex-1 text-white transition-all duration-300 ${item.iscompleted ? 'line-through opacity-60' : ''}`}>
                    {item.todo}
                  </div>
                  <div className="flex gap-2 transition-opacity duration-300 opacity-0 group-hover:opacity-100">
                    <button 
                      onClick={() => handledelete(item.id)} 
                      className="px-3 py-1 text-sm font-bold text-white transition-all duration-300 transform bg-red-500 rounded-lg hover:bg-red-600 hover:scale-110"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
          
          {todos.length > 0 && (
            <div className="mt-8 text-center">
              <p className="text-gray-300">

              </p>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default App
