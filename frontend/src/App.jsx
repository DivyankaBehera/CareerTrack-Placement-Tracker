
import { useState, useEffect } from 'react'
import './App.css'

function App() {

  // Application states
  const [applications, setApplications] = useState([])

  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [showForm, setShowForm] = useState(false)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [formData, setFormData] = useState({
    company: '',
    role: '',
    date: '',
    status: 'Applied',
  })

  // GET API: Fetch applications from MongoDB
  useEffect(() => {

    async function fetchApplications() {

      try {
        setLoading(true)
        setError('')

        const response = await fetch(
          'http://localhost:5000/api/applications'
        )

        const result = await response.json()

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || 'Failed to fetch applications'
          )
        }

        setApplications(result.data)

      } catch (error) {

        console.error('Fetch error:', error)
        setError(error.message)

      } finally {
        setLoading(false)
      }
    }

    fetchApplications()

  }, [])

  // Dashboard statistics
  const total = applications.length

  const interviews = applications.filter(
    (app) => app.status === 'Interview'
  ).length

  const selected = applications.filter(
    (app) => app.status === 'Selected'
  ).length

  const rejected = applications.filter(
    (app) => app.status === 'Rejected'
  ).length

  // Search and filter applications
  

  const filteredApplications = applications.filter((app) => {
    const searchText = search.toLowerCase().trim()

    const company = (app.company || '').toLowerCase()
    const role = (app.role || '').toLowerCase()

    const matchesSearch =
      company.includes(searchText) ||
      role.includes(searchText)

    const matchesFilter =
      filter === 'All' || app.status === filter

    return matchesSearch && matchesFilter
  })


  // Handle form input changes
  function handleInputChange(e) {

    const { name, value } = e.target

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }))
  }

  
  // Add application permanently to MongoDB using POST API
  async function handleSubmit(e) {
    e.preventDefault()

    // Validate company name
    if (!formData.company.trim()) {
      alert('Please enter the company name.')
      return
    }

    // Validate job role
    if (!formData.role.trim()) {
      alert('Please enter the job role.')
      return
    }

    // Validate date
    if (!formData.date) {
      alert('Please select the application date.')
      return
    }

    // Prevent future dates
    const today = new Date()
    today.setHours(23, 59, 59, 999)

    const selectedDate = new Date(formData.date + 'T00:00:00')

    if (selectedDate > today) {
      alert('Application date cannot be in the future.')
      return
    }

    try {
      setError('')

      const response = await fetch(
        'http://localhost:5000/api/applications',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            ...formData,
            company: formData.company.trim(),
            role: formData.role.trim(),
          }),
        }
      )

      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || 'Failed to add application'
        )
      }

      setApplications((previousApplications) => [
        result.data,
        ...previousApplications,
      ])

      setFormData({
        company: '',
        role: '',
        date: '',
        status: 'Applied',
      })

      setShowForm(false)

      alert('Application added successfully!')

    }catch (error) {
      console.error('Add application error:', error)
      setError(error.message)
      alert(error.message)
    }
  }


  // Update application status (temporary frontend state)
  
  async function updateStatus(id, newStatus) {
    try {
      setError('')

      const response = await fetch(
        `http://localhost:5000/api/applications/${id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            status: newStatus,
          }),
        }
      )

      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || 'Failed to update application'
        )
      }

      setApplications((previousApplications) =>
        previousApplications.map((app) =>
          (app._id || app.id) === id
            ? result.data
            : app
        )
      )

    } catch (error) {
      console.error('Update application error:', error)
      setError(error.message)
      alert(error.message)
    }
  }


  // Delete application (temporary frontend state)
  
  async function deleteApplication(id) {
    try {
      setError('')

      const confirmed = window.confirm(
        'Are you sure you want to delete this application?'
      )

      if (!confirmed) {
        return
      }

      const response = await fetch(
        `http://localhost:5000/api/applications/${id}`,
        {
          method: 'DELETE',
        }
      )

      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || 'Failed to delete application'
        )
      }

      setApplications((previousApplications) =>
        previousApplications.filter(
          (app) => (app._id || app.id) !== id
        )
      )

      alert('Application deleted successfully!')

    } catch (error) {
      console.error('Delete application error:', error)
      setError(error.message)
      alert(error.message)
    }
  }


  return (

    <div className="app-layout">

      {/* Sidebar */}
      <aside className="sidebar">

        <h2 className="logo">CareerTrack.</h2>

        <p className="menu-label">MENU</p>

        <div className="nav-item active">
          ▦ Dashboard
        </div>

        <div className="nav-item">
          ▤ Applications
        </div>

        <div className="sidebar-bottom">
          <p>Placement Tracker</p>
          <small>Manage your career journey</small>
        </div>

      </aside>

      {/* Main dashboard */}
      <main className="main-content">

        {/* Header */}
        <header className="topbar">

          <div>
            <h2>Dashboard</h2>
            <p>Track your job applications in one place.</p>
          </div>

          <button
            type="button"
            className="add-button"
            onClick={() => setShowForm(true)}
          >
            + Add Application
          </button>

        </header>

        {/* Welcome section */}
        <section className="welcome-section">

          <h1>Welcome back! 👋</h1>

          <p>
            Here's an overview of your placement journey.
          </p>

        </section>

        {/* Statistics */}
        <section className="stats-grid">

          <div className="stat-card">
            <span>Total Applications</span>
            <h2>{total}</h2>
            <small>All applications</small>
          </div>

          <div className="stat-card">
            <span>Interviews</span>
            <h2>{interviews}</h2>
            <small>Interview opportunities</small>
          </div>

          <div className="stat-card">
            <span>Selected</span>
            <h2>{selected}</h2>
            <small>Successful applications</small>
          </div>

          <div className="stat-card">
            <span>Rejected</span>
            <h2>{rejected}</h2>
            <small>Unsuccessful applications</small>
          </div>

        </section>

        {/* Add application form */}
        {showForm && (

          <section className="form-card">

            <h2>Add New Application</h2>

            <form onSubmit={handleSubmit}>

              <div className="form-grid">

                <input
                  type="text"
                  name="company"
                  placeholder="Company name"
                  value={formData.company}
                  onChange={handleInputChange}
                  required
                />

                <input
                  type="text"
                  name="role"
                  placeholder="Job role"
                  value={formData.role}
                  onChange={handleInputChange}
                  required
                />

                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  required
                />

                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                >
                  <option value="Applied">Applied</option>
                  <option value="Assessment">Assessment</option>
                  <option value="Interview">Interview</option>
                  <option value="Selected">Selected</option>
                  <option value="Rejected">Rejected</option>
                </select>

              </div>

              <div className="form-actions">

                <button
                  type="submit"
                  className="add-button"
                >
                  Save Application
                </button>

                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

              </div>

            </form>

          </section>

        )}

        {/* Applications section */}
        <section className="applications-section">

          <div className="section-heading">

            <div>
              <h2>My Applications</h2>

              <p>
                Manage and monitor your job applications.
              </p>
            </div>

          </div>

          {/* Search and filter */}
          <div className="toolbar">

            <input
              type="text"
              placeholder="Search company or role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All</option>
              <option value="Applied">Applied</option>
              <option value="Assessment">Assessment</option>
              <option value="Interview">Interview</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>

          </div>

          {/* Applications table */}
          <div className="table-wrapper">

            {loading && (
              <p className="empty-message">
                Loading applications...
              </p>
            )}

            {error && (
              <p className="empty-message">
                Error: {error}
              </p>
            )}

            {!loading && !error && (

              <>
                <table>

                  <thead>
                    <tr>
                      <th>Company</th>
                      <th>Job Role</th>
                      <th>Applied Date</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>

                    {filteredApplications.map((app) => (

                      <tr key={app._id || app.id}>

                        <td>
                          <strong>{app.company}</strong>
                        </td>

                        <td>{app.role}</td>

                        <td>
                          {app.date?.slice(0, 10)}
                        </td>

                        <td>

                          <select
                            className="status-select"
                            value={app.status}
                            onChange={(e) =>
                              updateStatus(
                                app._id || app.id,
                                e.target.value
                              )
                            }
                          >
                            <option value="Applied">Applied</option>
                            <option value="Assessment">Assessment</option>
                            <option value="Interview">Interview</option>
                            <option value="Selected">Selected</option>
                            <option value="Rejected">Rejected</option>
                          </select>

                        </td>

                        <td>

                          <button
                            type="button"
                            className="delete-button"
                            onClick={() =>
                              deleteApplication(app._id || app.id)
                            }
                          >
                            Delete
                          </button>

                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

                {filteredApplications.length === 0 && (

                  <p className="empty-message">
                    No applications found.
                  </p>

                )}

              </>

            )}

          </div>

        </section>

      </main>

    </div>
  )
}

export default App
