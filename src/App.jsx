import { useState, useEffect } from 'react'
import TodoForm from './components/TodoForm'

function App() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos')
    return savedTodos ? JSON.parse(savedTodos) : []
  })
  const [editingId, setEditingId] = useState(null)
  const [editText, setEditText] = useState('')
  const [filterCategory, setFilterCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedDarkMode = localStorage.getItem('darkMode')
    return savedDarkMode ? JSON.parse(savedDarkMode) : false
  })

  // Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  // Save dark mode preference
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode))
  }, [isDarkMode])

  const addTodo = (todoData) => {
    const newTodo = {
      id: Date.now(),
      text: todoData.text,
      category: todoData.category,
      completed: false
    }
    setTodos([...todos, newTodo])
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const toggleComplete = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const startEdit = (id, currentText) => {
    setEditingId(id)
    setEditText(currentText)
  }

  const saveEdit = (id) => {
    if (editText.trim() !== '') {
      setTodos(todos.map(todo =>
        todo.id === id ? { ...todo, text: editText.trim() } : todo
      ))
    }
    setEditingId(null)
    setEditText('')
  }

  // Get unique categories for filter
  const categories = ['All', ...new Set(todos.map(todo => todo.category))]

  // Filter todos based on category AND search
  const filteredTodos = todos.filter(todo => {
    const matchesCategory = filterCategory === 'All' || todo.category === filterCategory
    const matchesSearch = todo.text.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  // Dark mode styles
  const darkModeStyles = isDarkMode ? {
    backgroundColor: '#1a1a1a',
    color: '#ffffff',
    minHeight: '100vh'
  } : {
    backgroundColor: '#ffffff',
    color: '#000000',
    minHeight: '100vh'
  }

  const cardStyle = isDarkMode ? {
    backgroundColor: '#2a2a2a',
    color: '#ffffff'
  } : {
    backgroundColor: '#f0f0f0',
    color: '#000000'
  }

  const completedStyle = isDarkMode ? {
    backgroundColor: '#1a3a1a',
    color: '#90ee90'
  } : {
    backgroundColor: '#d3ffd3',
    color: '#000000'
  }

  const inputStyle = isDarkMode ? {
    padding: '10px',
    borderRadius: '5px',
    border: '1px solid #555',
    backgroundColor: '#333',
    color: '#fff'
  } : {
    padding: '10px',
    borderRadius: '5px',
    border: '1px solid #ccc',
    backgroundColor: '#fff',
    color: '#000'
  }

  return (
    <div style={darkModeStyles}>
      <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
        {/* Header with Dark Mode Toggle */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h1>📝 Todo App with Categories</h1>
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            style={{
              padding: '10px 20px',
              backgroundColor: isDarkMode ? '#ffc107' : '#007bff',
              color: isDarkMode ? '#000' : '#fff',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              fontSize: '16px'
            }}
          >
            {isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
          </button>
        </div>
        
        <TodoForm onAdd={addTodo} />
        
        {/* Search Bar */}
        <div style={{ margin: '20px 0' }}>
          <input
            type="text"
            placeholder="🔍 Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ ...inputStyle, width: '100%', fontSize: '16px' }}
          />
        </div>
        
        {/* Category Filter Buttons */}
        <div style={{ margin: '20px 0', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <label style={{ fontWeight: 'bold', marginRight: '10px' }}>Filter by category:</label>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              style={{
                padding: '5px 15px',
                backgroundColor: filterCategory === cat ? (isDarkMode ? '#0056b3' : '#007bff') : (isDarkMode ? '#444' : '#e0e0e0'),
                color: filterCategory === cat ? 'white' : (isDarkMode ? '#fff' : '#000'),
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer'
              }}
            >
              {cat}
            </button>
          ))}
        </div>
        
        <div style={{ marginTop: '20px' }}>
          <h3>Tasks ({filteredTodos.length})</h3>
          {filteredTodos.length === 0 ? (
            <p style={{ color: isDarkMode ? '#aaa' : '#999' }}>No tasks found. Try a different search or category!</p>
          ) : (
            filteredTodos.map(todo => (
              <div key={todo.id} style={{
                padding: '10px',
                margin: '5px 0',
                ...(todo.completed ? completedStyle : cardStyle),
                borderRadius: '5px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                {editingId === todo.id ? (
                  <div style={{ display: 'flex', gap: '10px', flex: 1 }}>
                    <input
                      type="text"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      style={{ flex: 1, padding: '5px', borderRadius: '3px', border: '1px solid #ccc' }}
                      autoFocus
                    />
                    <button onClick={() => saveEdit(todo.id)} style={{ padding: '5px 10px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '3px', cursor: 'pointer' }}>💾 Save</button>
                    <button onClick={() => setEditingId(null)} style={{ padding: '5px 10px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '3px', cursor: 'pointer' }}>❌ Cancel</button>
                  </div>
                ) : (
                  <>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1 }}>
                      <input type="checkbox" checked={todo.completed} onChange={() => toggleComplete(todo.id)} style={{ width: '20px', height: '20px', cursor: 'pointer' }} />
                      <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>{todo.text}</span>
                      <span style={{ padding: '2px 8px', backgroundColor: '#007bff', color: 'white', borderRadius: '3px', fontSize: '12px' }}>{todo.category}</span>
                    </div>
                    <div style={{ display: 'flex', gap: '5px' }}>
                      <button onClick={() => startEdit(todo.id, todo.text)} style={{ padding: '5px 10px', backgroundColor: '#ffc107', border: 'none', borderRadius: '3px', cursor: 'pointer', color: '#000' }}>✏️ Edit</button>
                      <button onClick={() => deleteTodo(todo.id)} style={{ padding: '5px 10px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '3px', cursor: 'pointer' }}>🗑️ Delete</button>
                    </div>
                  </>
                )}
              </div>
            ))
          )}
        </div>

        {/* Stats */}
        <div style={{ marginTop: '20px', padding: '10px', textAlign: 'center', borderTop: `1px solid ${isDarkMode ? '#444' : '#ddd'}`, color: isDarkMode ? '#aaa' : '#666' }}>
          Total: {todos.length} | Completed: {todos.filter(t => t.completed).length} | Pending: {todos.filter(t => !t.completed).length}
        </div>
      </div>
    </div>
  )
}

export default App