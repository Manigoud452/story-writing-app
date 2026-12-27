
import { supabase } from '../lib/supabase'

// Get all chapters of a story
export async function getChapters(storyId) {
  const { data, error } = await supabase
    .from('chapters')
    .select('*')
    .eq('story_id', storyId)
    .order('position', { ascending: true })

  if (error) throw error

  return data
}

// Create a new chapter
export async function createChapter(storyId, title) {
  const { data: chapters, error: fetchError } = await supabase
    .from('chapters')
    .select('position')
    .eq('story_id', storyId)
    .order('position', { ascending: false })
    .limit(1)

  if (fetchError) throw fetchError

  const nextPosition = chapters.length
    ? chapters[0].position + 1
    : 1

  const { data, error } = await supabase
    .from('chapters')
    .insert({
      story_id: storyId,
      title: title.trim(),
      position: nextPosition,
      revision: 1
    })
    .select()
    .single()

  if (error) throw error

  return data
}

// Rename a chapter
export async function updateChapter(chapterId, title) {
  const { data: chapter, error: fetchError } = await supabase
    .from('chapters')
    .select('revision')
    .eq('id', chapterId)
    .single()

  if (fetchError) throw fetchError

  const { data, error } = await supabase
    .from('chapters')
    .update({
      title: title.trim(),
      revision: chapter.revision + 1,
      updated_at: new Date().toISOString()
    })
    .eq('id', chapterId)
    .select()
    .single()

  if (error) throw error

  return data
}

// Delete a chapter
export async function deleteChapter(chapterId) {
  const { error } = await supabase
    .from('chapters')
    .delete()
    .eq('id', chapterId)

  if (error) throw error
}

// Get all pages of a chapter
export async function getPages(chapterId) {
  const { data, error } = await supabase
    .from('pages')
    .select('*')
    .eq('chapter_id', chapterId)
    .order('position', { ascending: true })

  if (error) throw error

  return data
}

// Create a new page
export async function createPage(chapterId, title) {
  const { data: pages, error: fetchError } = await supabase
    .from('pages')
    .select('position')
    .eq('chapter_id', chapterId)
    .order('position', { ascending: false })
    .limit(1)

  if (fetchError) throw fetchError

  const nextPosition = pages.length
    ? pages[0].position + 1
    : 1

  const { data, error } = await supabase
    .from('pages')
    .insert({
      chapter_id: chapterId,
      title: title.trim(),
      content_json: {
        type: 'doc',
        content: []
      },
      position: nextPosition,
      revision: 1
    })
    .select()
    .single()

  if (error) throw error

  return data
}

// Save page content
export async function savePage(pageId, title, content) {
  const { data: page, error: fetchError } = await supabase
    .from('pages')
    .select('revision')
    .eq('id', pageId)
    .single()

  if (fetchError) throw fetchError

  const { data, error } = await supabase
    .from('pages')
    .update({
      title: title.trim(),
      content_json: content,
      revision: page.revision + 1,
      updated_at: new Date().toISOString()
    })
    .eq('id', pageId)
    .select()
    .single()

  if (error) throw error

  return data
}

// Delete a page
export async function deletePage(pageId) {
  const { error } = await supabase
    .from('pages')
    .delete()
    .eq('id', pageId)

  if (error) throw error
}
