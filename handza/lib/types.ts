export type UserRole = 'worker' | 'employer'

export type Profile = {
  id: string
  email: string
  full_name: string
  role: UserRole
  phone?: string
  location?: string
  bio?: string
  avatar_url?: string
  created_at: string
}

export type WorkerProfile = {
  id: string
  user_id: string
  skills: string[]
  hourly_rate?: number
  is_available: boolean
  id_verified: boolean
  rating: number
  total_reviews: number
}

export type Job = {
  id: string
  employer_id: string
  title: string
  description: string
  category: string
  location: string
  pay_rate: number
  pay_type: 'hourly' | 'fixed'
  status: 'open' | 'in_progress' | 'completed' | 'cancelled'
  is_urgent: boolean
  created_at: string
  employer?: Profile
}

export type JobApplication = {
  id: string
  job_id: string
  worker_id: string
  message?: string
  status: 'pending' | 'accepted' | 'rejected'
  created_at: string
}

export type Review = {
  id: string
  job_id: string
  reviewer_id: string
  reviewee_id: string
  rating: number
  comment?: string
  created_at: string
}

export const SERVICE_CATEGORIES = [
  'Plumbing',
  'Electrical',
  'Welding',
  'Glass Fitting',
  'Computer Repairs',
  'Cleaning',
  'Vehicle Washing',
  'Painting',
  'Household Help',
  'Loading & Logistics',
]
