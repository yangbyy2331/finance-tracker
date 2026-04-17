import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [operations, setOperations] = useState([])
  const [formData, setFormData] = useState({
    type: 'income',
    category: '',
    amount: ''
  })

  useEffect(() => {
    const saved = localStorage.getItem('finance_operations')
    if (saved) {
      setOperations(JSON.parse(saved))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('finance_operations', JSON.stringify(operations))
  }, [operations])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const addOperation = (e) => {
    e.preventDefault()
    
    if (!formData.category || !formData.amount) {
      alert('Заполните все поля!')
      return
    }

    const newOperation = {
      id: Date.now(),
      type: formData.type,
      category: formData.category,
      amount: parseFloat(formData.amount)
    }

    setOperations([newOperation, ...operations])
    
    setFormData({
      type: 'income',
      category: '',
      amount: ''
    })
  }

  const deleteOperation = (id) => {
    setOperations(operations.filter(op => op.id !== id))
  }

  const totalIncome = operations
    .filter(op => op.type === 'income')
    .reduce((sum, op) => sum + op.amount, 0)

  const totalExpense = operations
    .filter(op => op.type === 'expense')
    .reduce((sum, op) => sum + op.amount, 0)

  const balance = totalIncome - totalExpense

  return (
    <div className="app">
      <h1>📊 Учёт личных финансов</h1>
      
      <div className="stats">
        <div className="stat-card income">
          <h3>💰 Доходы</h3>
          <p>{totalIncome} ₽</p>
        </div>
        <div className="stat-card expense">
          <h3>💸 Расходы</h3>
          <p>{totalExpense} ₽</p>
        </div>
        <div className={`stat-card balance ${balance >= 0 ? 'positive' : 'negative'}`}>
          <h3>⚖️ Баланс</h3>
          <p>{balance} ₽</p>
        </div>
      </div>

      <div className="form-container">
        <h2>➕ Добавить операцию</h2>
        <form onSubmit={addOperation}>
          <div className="form-group">
            <label>Тип:</label>
            <select name="type" value={formData.type} onChange={handleChange}>
              <option value="income">📈 Доход</option>
              <option value="expense">📉 Расход</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>Категория:</label>
            <input
              type="text"
              name="category"
              placeholder="Например: Зарплата, Еда, Такси..."
              value={formData.category}
              onChange={handleChange}
            />
          </div>
          
          <div className="form-group">
            <label>Сумма (₽):</label>
            <input
              type="number"
              name="amount"
              placeholder="1000"
              value={formData.amount}
              onChange={handleChange}
            />
          </div>
          
          <button type="submit">Добавить</button>
        </form>
      </div>

      <div className="operations-list">
        <h2>📋 История операций</h2>
        {operations.length === 0 ? (
          <p className="empty-message">Нет операций. Добавьте первую!</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Тип</th>
                <th>Категория</th>
                <th>Сумма</th>
                <th>Действие</th>
              </tr>
            </thead>
            <tbody>
              {operations.map(op => (
                <tr key={op.id} className={op.type}>
                  <td>{op.type === 'income' ? '📈 Доход' : '📉 Расход'}</td>
                  <td>{op.category}</td>
                  <td className="amount">{op.amount} ₽</td>
                  <td>
                    <button className="delete-btn" onClick={() => deleteOperation(op.id)}>
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

export default App