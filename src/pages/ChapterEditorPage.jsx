
import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import RichTextEditor from '../components/RichTextEditor'
import {
  getChapters,
  createChapter,
  updateChapter,
  deleteChapter,
  getPages,
  createPage,
  savePage,
  deletePage
} from '../services/chapterService'

function ChapterEditorPage() {
  const { storyId } = useParams()
  const navigate = useNavigate()

  const [story, setStory] = useState(null)
  const [chapters, setChapters] = useState([])
  const [pages, setPages] = useState([])
  const [activeChapter, setActiveChapter] = useState(null)
  const [activePage, setActivePage] = useState(null)

  const [pageTitle, setPageTitle] = useState('')
  const [content, setContent] = useState({
    type: 'doc',
    content: [{ type: 'paragraph' }]
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  // Load story and chapters
  async function loadStory() {
    try {
      setLoading(true)
      setError('')

      const { data, error } = await supabase
        .from('stories')
        .select('id, title')
        .eq('id', storyId)
        .single()

      if (error) throw error

      setStory(data)

      const chapterData = await getChapters(storyId)
      setChapters(chapterData)

    } catch (err) {
      setError(err.message || 'Could not load story.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadStory()
  }, [storyId])

  // Load pages of selected chapter
  async function openChapter(chapter) {
    try {
      setError('')
      setActiveChapter(chapter)
      setActivePage(null)
      setPageTitle('')
      setContent({
        type: 'doc',
        content: [{ type: 'paragraph' }]
      })

      const data = await getPages(chapter.id)
      setPages(data)
    } catch (err) {
      setError(err.message || 'Could not load pages.')
    }
  }

  // Open selected page
  function openPage(page) {
    setActivePage(page)
    setPageTitle(page.title)
    setContent(page.content_json || {
      type: 'doc',
      content: [{ type: 'paragraph' }]
    })
  }

  // Add chapter
  async function handleAddChapter() {
    const title = window.prompt('Enter chapter name:')

    if (!title || !title.trim()) return

    try {
      setError('')

      const chapter = await createChapter(storyId, title)
      setChapters(current => [...current, chapter])

      await openChapter(chapter)
    } catch (err) {
      setError(err.message || 'Could not create chapter.')
    }
  }

  // Rename chapter
  async function handleRenameChapter(chapter) {
    const title = window.prompt('Enter new chapter name:', chapter.title)

    if (!title || !title.trim()) return

    try {
      const updated = await updateChapter(chapter.id, title)

      setChapters(current =>
        current.map(item =>
          item.id === chapter.id ? updated : item
        )
      )

      if (activeChapter?.id === chapter.id) {
        setActiveChapter(updated)
      }
    } catch (err) {
      setError(err.message || 'Could not rename chapter.')
    }
  }

  // Delete chapter
  async function handleDeleteChapter(chapter) {
    if (!window.confirm('Delete this chapter and all its pages?')) return

    try {
      await deleteChapter(chapter.id)

      setChapters(current =>
        current.filter(item => item.id !== chapter.id)
      )

      if (activeChapter?.id === chapter.id) {
        setActiveChapter(null)
        setActivePage(null)
        setPages([])
        setContent({
          type: 'doc',
          content: [{ type: 'paragraph' }]
        })
      }
    } catch (err) {
      setError(err.message || 'Could not delete chapter.')
    }
  }

  // Add page
  async function handleAddPage() {
    if (!activeChapter) return

    const title = window.prompt('Enter page name:')

    if (!title || !title.trim()) return

    try {
      const page = await createPage(activeChapter.id, title)

      setPages(current => [...current, page])
      openPage(page)
    } catch (err) {
      setError(err.message || 'Could not create page.')
    }
  }

  // Save page
  async function handleSavePage() {
    if (!activePage) return

    try {
      setSaving(true)
      setError('')

      const updated = await savePage(
        activePage.id,
        pageTitle,
        content
      )

      setActivePage(updated)

      setPages(current =>
        current.map(page =>
          page.id === updated.id ? updated : page
        )
      )
    } catch (err) {
      setError(err.message || 'Could not save page.')
    } finally {
      setSaving(false)
    }
  }

  // Delete page
  async function handleDeletePage(page) {
    if (!window.confirm('Delete this page?')) return

    try {
      await deletePage(page.id)

      setPages(current =>
        current.filter(item => item.id !== page.id)
      )

      if (activePage?.id === page.id) {
        setActivePage(null)
        setPageTitle('')
        setContent({
          type: 'doc',
          content: [{ type: 'paragraph' }]
        })
      }
    } catch (err) {
      setError(err.message || 'Could not delete page.')
    }
  }

  if (loading) return <p>Loading editor...</p>

  if (error && !story) {
    return <p className="error-message">{error}</p>
  }

  if (!story) return <p>Story not found.</p>

  return (
    <main className="chapter-editor-page">

      <header className="editor-header">
        <button onClick={() => navigate('/my-stories')}>
          ← Back
        </button>

        <h2>{story.title}</h2>

        <span>Story Editor</span>
      </header>

      {error && <p className="error-message">{error}</p>}

      <div className="editor-layout">

        {/* Chapter sidebar */}
        <aside className="chapter-sidebar">
          <h3>Chapters</h3>

          <button onClick={handleAddChapter}>
            + Add Chapter
          </button>

          {chapters.map(chapter => (
            <div
              key={chapter.id}
              className="chapter-item"
            >
              <button
                className="chapter-select"
                onClick={() => openChapter(chapter)}
              >
                {chapter.title}
              </button>

              <button onClick={() => handleRenameChapter(chapter)}>
                Rename
              </button>

              <button onClick={() => handleDeleteChapter(chapter)}>
                Delete
              </button>
            </div>
          ))}
        </aside>

        {/* Page sidebar */}
        <aside className="page-sidebar">
          <h3>Pages</h3>

          {activeChapter && (
            <button onClick={handleAddPage}>
              + Add Page
            </button>
          )}

          {pages.map(page => (
            <div key={page.id} className="page-item">
              <button onClick={() => openPage(page)}>
                {page.title}
              </button>

              <button onClick={() => handleDeletePage(page)}>
                Delete
              </button>
            </div>
          ))}
        </aside>

        {/* Writing area */}
        <section className="writing-area">

          {!activeChapter && (
            <p>Select a chapter or create a new one.</p>
          )}

          {activeChapter && !activePage && (
            <p>Select a page or create a new one.</p>
          )}

          {activePage && (
            <>
              <input
                className="page-title-input"
                value={pageTitle}
                onChange={e => setPageTitle(e.target.value)}
                placeholder="Page title"
              />

              <RichTextEditor
                content={content}
                onChange={setContent}
              />

              <button
                onClick={handleSavePage}
                disabled={saving}
              >
                {saving ? 'Saving...' : 'Save Page'}
              </button>
            </>
          )}

        </section>

      </div>
    </main>
  )
}

export default ChapterEditorPage
