import { useState } from 'react'
import { Link } from 'react-router-dom'
import students from '../data/students'
import StudentCard from './StudentCard'

function StudentList() {
  const [displayCount, setDisplayCount] = useState(10)
  const displayedStudents = students.slice(0, displayCount)
  const hasMore = displayCount < students.length

  const handleSeeMore = () => {
    setDisplayCount(prev => Math.min(prev + 10, students.length))
  }

  if (students.length === 0) {
    return (
      <div className="container mt-4">
        <div className="alert alert-info">
          <h4>No students found</h4>
          <p>There are no students in the catalog.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container mt-4">
      <header className="mb-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h1 className="display-4">E C Student Catalog</h1>
          <Link to="/" className="btn btn-outline-primary">Home</Link>
        </div>
        <h2 className="mb-2">Student Catalog</h2>
        <p className="text-muted">Browse student profiles and view detailed information.</p>
        <p className="text-muted">Showing {displayedStudents.length} of {students.length} students</p>
      </header>

      <div className="row">
        {displayedStudents.map(student => (
          <StudentCard key={student.id} student={student} />
        ))}
      </div>

      {hasMore && (
        <div className="text-center mt-4 mb-5">
          <button className="btn btn-primary btn-lg" onClick={handleSeeMore}>
            See more
          </button>
        </div>
      )}
    </div>
  )
}

export default StudentList

