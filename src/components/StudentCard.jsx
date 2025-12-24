import { useNavigate } from 'react-router-dom'

function StudentCard({ student }) {
  const navigate = useNavigate()

  const handleClick = () => {
    navigate(`/students/${student.id}`)
  }

  return (
    <div className="col-md-6 col-lg-3 mb-4">
      <div className="card h-100 shadow-sm" style={{ cursor: 'pointer' }} onClick={handleClick}>
        <div className="card-body text-center">
          <img 
            src={student.image} 
            alt={student.fullName}
            className="rounded-circle mb-3"
            style={{ width: '100px', height: '100px', objectFit: 'cover' }}
          />
          <h5 className="card-title">{student.fullName}</h5>
          <p className="card-text text-muted mb-2">Group: {student.group}</p>
          <div className="d-flex justify-content-center gap-2 mb-3">
            <span className="badge bg-primary">Year {student.year}</span>
            <span className="badge bg-success">GPA: {student.gpa}</span>
          </div>
          <button className="btn btn-primary btn-sm" onClick={(e) => { e.stopPropagation(); handleClick(); }}>
            View details
          </button>
        </div>
      </div>
    </div>
  )
}

export default StudentCard

