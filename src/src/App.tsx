
import { useState } from 'react'

function App() {
  const [language, setLanguage] = useState('English')

  return (
    <div>
      <h1>Vrush Office ERP</h1>

      <p>Complete Office Management System</p>

      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
      >
        <option>English</option>
        <option>मराठी</option>
        <option>हिंदी</option>
      </select>

      <h2>Welcome to Office ERP</h2>

      <p>Manage your complete office operations in one place.</p>
    </div>
  )
}

export default App
