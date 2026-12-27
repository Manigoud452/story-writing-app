import { supabase } from '../lib/supabase'

// REGISTER
export async function registerUser({ fullName, email, password }) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
      },
      emailRedirectTo: window.location.origin,
    },
  })

  if (error) throw error

  return data
}

// LOGIN
export async function loginUser({ email, password }) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) throw error

  return data
}

// LOGOUT
export async function logoutUser() {
  const { error } = await supabase.auth.signOut()

  if (error) throw error
}

// SEND PASSWORD RESET EMAIL
export async function resetPassword(email) {
  const { data, error } = await supabase.auth.resetPasswordForEmail(
    email,
    {
      redirectTo: `${window.location.origin}/reset-password`,
    }
  )

  if (error) throw error

  return data
}

// GET CURRENT SESSION
export async function getCurrentSession() {
  const { data, error } = await supabase.auth.getSession()

  if (error) throw error

  return data.session
}

// LISTEN FOR LOGIN / LOGOUT CHANGES
export function listenToAuthChanges(callback) {
  return supabase.auth.onAuthStateChange((event, session) => {
    callback(event, session)
  })
}