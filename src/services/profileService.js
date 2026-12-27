import { supabase } from '../lib/supabase'

// Get the logged-in user's profile
export async function getMyProfile() {
  const { data: { user }, error: authError } =
    await supabase.auth.getUser()

  if (authError) throw authError
  if (!user) throw new Error('You must be logged in.')

  const { data, error } = await supabase
    .from('profiles')
    .select('id, full_name, email, age, gender')
    .eq('id', user.id)
    .single()

  if (error) throw error

  return data
}

// Update the logged-in user's profile
export async function updateMyProfile(profile) {
  const { data: { user }, error: authError } =
    await supabase.auth.getUser()

  if (authError) throw authError
  if (!user) throw new Error('You must be logged in.')

  const { data, error } = await supabase
    .from('profiles')
    .update({
      full_name: profile.full_name.trim(),
      age: profile.age === '' ? null : Number(profile.age),
      gender: profile.gender || null,
      updated_at: new Date().toISOString(),
    })
    .eq('id', user.id)
    .select('id, full_name, email, age, gender')
    .single()

  if (error) throw error

  return data
}