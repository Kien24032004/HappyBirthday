import { useState } from 'react'
import BirthdayPage from './pages/BirthdayPage'
import LuckyDrawPage from './pages/LuckyDrawPage'

function App() {
  const [page, setPage] = useState('birthday')

  return (
    <div>
      {page === 'birthday' ? (
        <BirthdayPage onNavigate={() => setPage('lucky-draw')} />
      ) : (
        <LuckyDrawPage />
      )}
    </div>
  )
}

export default App