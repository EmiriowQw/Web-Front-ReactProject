import { Routes, Route } from 'react-router-dom'
import StudentList from './components/StudentList'
import StudentDetail from './components/StudentDetail'

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<StudentList />} />
        <Route path="/students/:id" element={<StudentDetail />} />
      </Routes>
    </div>
  )
}

export default App

