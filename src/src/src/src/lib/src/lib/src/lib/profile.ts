
import { supabase } from './supabase'

export interface UserProfile {
  id: string
  full_name: string
  email: string
  role: string
  department?: string | null
  avatar_url?: string | null
  created_at?: string
}

export async function getMyProfile(): Promise<UserProfile> {
  const { data: authData, error: authError } =
    await supabase.auth.getUser()

  if (authError) throw authError

  if (!authData.user) {
    throw new Error('User is not logged in')
  }

  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', authData.user.id)
    .single()

  if (error) throw error

  return data as UserProfile
}

export async function updateMyProfile(
  updates: Partial<Pick<UserProfile, 'full_name' | 'department' | 'avatar_url'>>
) {
  const { data: authData, error: authError } =
    await supabase.auth.getUser()

  if (authError) throw authError

  if (!authData.user) {
    throw new Error('User is not logged in')
  }

  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', authData.user.id)
    .select()
    .single()

  if (error) throw error

  return data as UserProfile
}
