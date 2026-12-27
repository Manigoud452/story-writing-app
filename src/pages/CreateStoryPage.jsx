
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createStory } from '../services/storyService'

function CreateStoryPage() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    title: '',
    description: '',
    category: 'Blank',
    hero: '',
    villain: '',
    writing_mode: 'continuous'
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  async function handleSubmit(e) {
    e.preventDefault()

    try {
      setLoading(true)
      setError('')

      await createStory(form)

      alert('Story created successfully!')

      navigate('/my-stories')
    } catch (err) {
      setError(err.message || 'Could not create story.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="create-story-page">
      <h1>Create New Story</h1>
      <p>Start your creative journey.</p>

      <form onSubmit={handleSubmit}>

        <label>Story Name</label>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Enter story name"
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Describe your story"
        />

        <label>Category</label>
        <select
          name="category"
          value={form.category}
          onChange={handleChange}
        >
          <option value="One Piece">One Piece</option>
          <option value="Novels">Novels</option>
          <option value="Blank">Blank</option>
        </select>

        <label>Hero Name</label>
        <input
          name="hero"
          value={form.hero}
          onChange={handleChange}
          placeholder="Enter hero name"
        />

        <label>Villain Name</label>
        <input
          name="villain"
          value={form.villain}
          onChange={handleChange}
          placeholder="Enter villain name"
        />

        <label>Writing Mode</label>

<select
  name="writing_mode"
  value={form.writing_mode}
  onChange={handleChange}
>
  <option value="continuous">Single Chapter</option>
  <option value="chapter">Multiple Chapters</option>
</select>

        {error && <p className="error-message">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? 'Creating...' : 'Save & Create'}
        </button>

      </form>
    </main>
  )
}

export default CreateStoryPage
