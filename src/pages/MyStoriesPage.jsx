
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getMyStories, deleteStory } from '../services/storyService'

function MyStoriesPage() {
  const [stories, setStories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function loadStories() {
    try {
      setError('')
      setLoading(true)

      const data = await getMyStories()
      setStories(data)
    } catch (err) {
      setError(err.message || 'Could not load your stories.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadStories()
  }, [])

  async function handleDelete(storyId) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this story?'
    )

    if (!confirmed) return

    try {
      await deleteStory(storyId)
      setStories((current) =>
        current.filter((story) => story.id !== storyId)
      )
    } catch (err) {
      setError(err.message || 'Could not delete the story.')
    }
  }

  return (
    <main className="my-stories-page">
      <header className="stories-header">
        <div>
          <h1>My Personal Stories</h1>
          <p>Your private writing space.</p>
        </div>

        <Link to="/create-story" className="primary-button">
          + Create New Story
        </Link>
      </header>

      <section className="story-categories">
        <div className="category-card">
          <h2>One Piece</h2>
          <p>Create your own One Piece-inspired stories.</p>
        </div>

        <div className="category-card">
          <h2>Novels</h2>
          <p>Write and organize your original novels.</p>
        </div>

        <div className="category-card">
          <h2>Blank</h2>
          <p>Start writing with a completely blank canvas.</p>
        </div>
      </section>

      <section className="my-stories-list">
        <h2>Your Stories</h2>

        {loading && <p>Loading your stories...</p>}

        {error && <p className="error-message">{error}</p>}

        {!loading && !error && stories.length === 0 && (
          <p>You haven't created any stories yet.</p>
        )}

        {!loading && stories.length > 0 && (
          <div className="stories-grid">
            {stories.map((story) => (
              <article className="story-card" key={story.id}>
                <h3>{story.title}</h3>

                <p>{story.description || 'No description yet.'}</p>

                <p>Category: {story.category}</p>

                <p>
                  Last updated:{' '}
                  {new Date(story.updated_at).toLocaleDateString()}
                </p>

                <div className="story-card-actions">
                  <Link to={`/stories/${story.id}`}>
                    Open Story
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleDelete(story.id)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default MyStoriesPage
