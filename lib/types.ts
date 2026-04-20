export type ItemStatus = 'idea' | 'doing' | 'done' | 'abandoned'

export interface Profile {
  id: string
  handle: string
  contact: string | null
  created_at: string
}

export interface Item {
  id: string
  user_id: string
  title: string
  description: string | null
  status: ItemStatus
  link: string | null
  prompt: string | null
  is_public: boolean
  created_at: string
  updated_at: string
  profiles?: Profile
}
