import { neon } from "@neondatabase/serverless"

export const sql = neon(process.env.POSTGRES_URL!)

export type User = {
  id: string
  email: string
  password_hash: string
  created_at: Date
  updated_at: Date
}

export type Profile = {
  id: string
  user_id: string
  display_name: string
  avatar_url: string | null
  bio: string | null
  skills_offered: string[]
  skills_sought: string[]
  location: string | null
  created_at: Date
  updated_at: Date
}

export type CartItem = {
  id: string
  user_id: string
  skill_name: string
  skill_category: string | null
  provider_name: string | null
  provider_id: string | null
  duration_minutes: number
  notes: string | null
  created_at: Date
}

export type SkillSession = {
  id: string
  requester_id: string
  provider_id: string | null
  skill_name: string
  skill_category: string | null
  status: string
  scheduled_date: Date | null
  duration_minutes: number
  notes: string | null
  created_at: Date
  updated_at: Date
}
