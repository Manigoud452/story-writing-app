import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  getMyProfile,
  updateMyProfile,
} from '../services/profileService'

export default function ProfilePage() {
  const [profile, setProfile] = useState({
    full_name: '',
    email: '',
    age: '',
    gender: '',
  })

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    async function loadProfile() {
      try {
        const data = await getMyProfile()

        setProfile({
          full_name: data.full_name || '',
          email: data.email || '',
          age: data.age ?? '',
          gender: data.gender || '',
        })
      } catch (err) {
        setError(err.message || 'Unable to load profile.')
      } finally {
        setLoading(false)
      }
    }

    loadProfile()
  }, [])

  function handleChange(event) {
    const { name, value } = event.target

    setProfile((current) => ({
      ...current,
      [name]: value,
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setMessage('')

    if (profile.full_name.trim().length < 2) {
      setError('Please enter a name with at least 2 characters.')
      return
    }

    if (
      profile.age !== '' &&
      (!Number.isInteger(Number(profile.age)) ||
        Number(profile.age) < 13 ||
        Number(profile.age) > 120)
    ) {
      setError('Enter an age between 13 and 120, or leave it blank.')
      return
    }

    setSaving(true)

    try {
      const updated = await updateMyProfile(profile)

      setProfile((current) => ({
        ...current,
        full_name: updated.full_name || '',
        email: updated.email || '',
        age: updated.age ?? '',
        gender: updated.gender || '',
      }))

      setMessage('Your profile has been saved successfully.')
    } catch (err) {
      setError(err.message || 'Unable to save your profile.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <p className="loading-message">Loading your profile...</p>
  }

  return (
    <main className="profile-page">
      <section className="profile-card">
        <Link to="/dashboard">← Back to dashboard</Link>

        <h1>My Profile</h1>
        <p>Manage your personal information.</p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="full_name">Full name</label>
          <input
            id="full_name"
            name="full_name"
            value={profile.full_name}
            onChange={handleChange}
            required
          />

          <label htmlFor="email">Email address</label>
          <input
            id="email"
            type="email"
            value={profile.email}
            disabled
          />

          <label htmlFor="age">Age (optional)</label>
          <input
            id="age"
            name="age"
            type="number"
            min="13"
            max="120"
            value={profile.age}
            onChange={handleChange}
            placeholder="Your age"
          />

          <label htmlFor="gender">Gender (optional)</label>
          <select
            id="gender"
            name="gender"
            value={profile.gender}
            onChange={handleChange}
          >
            <option value="">Prefer not to say</option>
            <option value="Female">Female</option>
            <option value="Male">Male</option>
            <option value="Non-binary">Non-binary</option>
            <option value="Other">Other</option>
          </select>

          {error && (
            <p className="form-error" role="alert">{error}</p>
          )}

          {message && (
            <p className="form-success" role="status">{message}</p>
          )}

          <button type="submit" disabled={saving}>
            {saving ? 'Saving...' : 'Save profile'}
          </button>
        </form>
      </section>
    </main>
  )
}