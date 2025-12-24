import { useParams, useNavigate } from 'react-router-dom'
import students from '../data/students'

function StudentDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const studentId = parseInt(id, 10)
  const student = !isNaN(studentId) ? students.find(s => s.id === studentId) : null

  if (!student) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger">
          <h4>Student not found</h4>
          <p>The student with ID {id} does not exist.</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            Back to list
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow">
            <div className="card-body text-center p-5">
              <img 
                src={student.image} 
                alt={student.fullName}
                className="img-fluid rounded-circle mb-4"
                style={{ width: '200px', height: '200px', objectFit: 'cover' }}
              />
              <h1 className="card-title mb-4">{student.fullName}</h1>
              
              <div className="card bg-light p-4 mb-4">
                <div className="row text-start">
                  <div className="col-md-6 mb-3">
                    <strong>ID:</strong> {student.id}
                  </div>
                  <div className="col-md-6 mb-3">
                    <strong>Full Name:</strong> {student.fullName}
                  </div>
                  <div className="col-md-6 mb-3">
                    <strong>Group:</strong> {student.group}
                  </div>
                  <div className="col-md-6 mb-3">
                    <strong>Year:</strong> {student.year}
                  </div>
                  <div className="col-md-6 mb-3">
                    <strong>GPA:</strong> 
                    <span className="badge bg-success ms-2">{student.gpa}</span>
                  </div>
                </div>
              </div>

              <button 
                className="btn btn-primary btn-lg" 
                onClick={() => navigate('/')}
              >
                Back to list
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StudentDetail

