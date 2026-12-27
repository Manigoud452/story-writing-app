import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { logoutUser } from '../services/authService'
import { Link } from 'react-router-dom'
export default function DashboardPage() {
  const { user } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    try {
      await logoutUser()
      navigate('/login', { replace: true })
    } catch (error) {
      alert(error.message)
    }
  }

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <h1>Story Writing App</h1>
        <button onClick={handleLogout}>Log out</button>
      </header>

      <section className="dashboard-welcome">
        <p>
          <Link to="/my-stories" className="primary-button">
  My Personal Stories
</Link>
  <Link to="/profile">View and edit my profile</Link>
</p>
        <h2>Welcome to your writing space!</h2>
        <p>You are logged in as: {user?.email}</p>
        <p>Your personal story dashboard will be built next.</p>
      </section>
    </main>
  )
}