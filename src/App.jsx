import { useState, useEffect } from 'react'
import './index.css'

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('modern-todos')
    return saved ? JSON.parse(saved) : []
  })
  const [input, setInput] = useState('')

  useEffect(() => {
    localStorage.setItem('modern-todos', JSON.stringify(todos))
  }, [todos])

  const addTodo = (e) => {
    e.preventDefault()
    if (!input.trim()) return
    setTodos([...todos, { id: Date.now(), text: input, completed: false }])
    setInput('')
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  return (
    <div className="todo-container">
      <h1>My Workspace</h1>
      
      <form className="input-group" onSubmit={addTodo}>
        <input 
          type="text" 
          placeholder="What's on your mind today?" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button className="add-btn" type="submit">Add</button>
      </form>

      <ul className="todo-list">
        {todos.length === 0 ? (
          <p style={{textAlign: 'center', opacity: 0.4}}>No tasks yet. Start being productive!</p>
        ) : (
          todos.map(todo => (
            <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
              <div className="todo-content">
                <input 
                  type="checkbox" 
                  checked={todo.completed} 
                  onChange={() => toggleTodo(todo.id)}
                  style={{width: '20px', cursor: 'pointer'}}
                />
                <span className="todo-text">{todo.text}</span>
              </div>
              <button 
                className="delete-btn"
                onClick={() => deleteTodo(todo.id)}
              >
                ✕
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  )
}

export default App
