import type { CollaborationType, DevelopmentStage } from '@/types'

export const NIGERIAN_STATES = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno',
  'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'FCT Abuja', 'Gombe',
  'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara',
  'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau',
  'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara',
] as const

export const NIGERIAN_CITIES_BY_STATE: Record<string, string[]> = {
  Lagos: ['Lagos Island', 'Victoria Island', 'Ikeja', 'Yaba', 'Lekki', 'Surulere', 'Ikorodu', 'Epe'],
  'FCT Abuja': ['Abuja Municipal', 'Wuse', 'Maitama', 'Garki', 'Gwagwalada', 'Kubwa'],
  Rivers: ['Port Harcourt', 'Eleme', 'Obio/Akpor', 'Bonny'],
  Oyo: ['Ibadan', 'Ogbomoso', 'Oyo Town'],
  Kano: ['Kano Municipal', 'Nassarawa', 'Tarauni', 'Fagge'],
  Enugu: ['Enugu Urban', 'Nsukka', 'Udi'],
  Anambra: ['Awka', 'Onitsha', 'Nnewi'],
  'Akwa Ibom': ['Uyo', 'Eket', 'Ikot Ekpene'],
  Delta: ['Warri', 'Asaba', 'Ughelli'],
  Ogun: ['Abeokuta', 'Sagamu', 'Ijebu Ode'],
  Kaduna: ['Kaduna North', 'Kaduna South', 'Zaria'],
  Edo: ['Benin City', 'Ekpoma', 'Auchi'],
  Osun: ['Osogbo', 'Ile-Ife', 'Ijebu-Jesa'],
  Ondo: ['Akure', 'Ondo Town'],
  Plateau: ['Jos', 'Barkin Ladi'],
  Bauchi: ['Bauchi', 'Azare'],
  Borno: ['Maiduguri'],
  Imo: ['Owerri', 'Orlu'],
  Abia: ['Umuahia', 'Aba'],
  Ebonyi: ['Abakaliki'],
  Kwara: ['Ilorin', 'Offa'],
  Kogi: ['Lokoja', 'Okene'],
  Niger: ['Minna'],
  Nasarawa: ['Lafia'],
  Benue: ['Makurdi'],
  'Cross River': ['Calabar'],
  Adamawa: ['Yola'],
  Gombe: ['Gombe'],
  Jigawa: ['Dutse'],
  Katsina: ['Katsina'],
  Kebbi: ['Birnin Kebbi'],
  Sokoto: ['Sokoto'],
  Taraba: ['Jalingo'],
  Yobe: ['Damaturu'],
  Zamfara: ['Gusau'],
  Bayelsa: ['Yenagoa'],
  Ekiti: ['Ado-Ekiti'],
}

export const IDEA_CATEGORIES = [
  'Agritech', 'Fintech', 'Healthtech', 'Edtech', 'Logistics & Supply Chain',
  'Clean Energy', 'Real Estate & Construction', 'Retail & Commerce',
  'Manufacturing', 'Creator Economy', 'Climate & Environment', 'HR & Talent',
  'Legal & Compliance', 'Travel & Hospitality', 'Community & Social Impact',
  'AI & Data', 'Media & Entertainment', 'Other',
] as const

export const COLLABORATION_TYPES: Array<{ value: CollaborationType; label: string }> = [
  { value: 'co-founder', label: 'Co-founder' },
  { value: 'investor', label: 'Investor' },
  { value: 'developer', label: 'Developer' },
  { value: 'designer', label: 'Designer' },
  { value: 'mentor', label: 'Mentor' },
  { value: 'strategic-partner', label: 'Strategic partner' },
  { value: 'distribution', label: 'Distribution partner' },
]

export const DEVELOPMENT_STAGES: Array<{ value: DevelopmentStage; label: string; hint: string }> = [
  { value: 'concept', label: 'Concept', hint: 'Idea on paper, not yet built' },
  { value: 'prototype', label: 'Prototype', hint: 'Early model or demo exists' },
  { value: 'mvp', label: 'MVP', hint: 'Minimum viable product in use' },
  { value: 'launched', label: 'Launched', hint: 'Live with early customers' },
  { value: 'scaling', label: 'Scaling', hint: 'Growing traction and operations' },
]

export const TRENDING_TOPICS = [
  'Nigerian Startups', 'Fintech', 'Agritech', 'Remote Work', 'Small Business',
  'Funding in Africa', 'Product Design', 'Solar Energy', 'Creator Economy', 'Public Policy',
]

export const COMMON_SKILLS = [
  'Product Management', 'Full-stack Engineering', 'UI/UX Design', 'Digital Marketing',
  'Financial Modelling', 'Sales & BD', 'Operations', 'Data Analysis', 'Supply Chain',
  'Agronomy', 'Regulatory Compliance', 'Brand Strategy', 'Fundraising', 'Mobile Development',
  'AI / Machine Learning', 'Customer Success', 'Legal', 'Accounting',
]

export const REPORT_REASONS = [
  'Spam or misleading content',
  'Harassment or abuse',
  'Intellectual property concern',
  'Inappropriate or harmful content',
  'Fake profile or impersonation',
  'Other',
] as const
