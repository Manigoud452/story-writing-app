
import { supabase } from '../lib/supabase'

// Get all personal stories belonging to the logged-in user
export async function getMyStories() {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError) throw authError
  if (!user) throw new Error('Please log in first.')

  const { data, error } = await supabase
    .from('stories')
    .select('*')
    .eq('user_id', user.id)
    .order('updated_at', { ascending: false })

  if (error) throw error

  return data
}

// Create a new personal story
export async function createStory(story) {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError) throw authError
  if (!user) throw new Error('Please log in first.')

  const { data, error } = await supabase
    .from('stories')
    .insert({
      user_id: user.id,
      title: story.title.trim(),
      description: story.description || null,
      category: story.category,
      writing_mode: story.writing_mode,
      hero: story.hero || null,
      villain: story.villain || null,
    })
    .select()
    .single()

  if (error) throw error

  return data
}

// Delete a personal story
export async function deleteStory(storyId) {
  const { error } = await supabase
    .from('stories')
    .delete()
    .eq('id', storyId)

  if (error) throw error
}
