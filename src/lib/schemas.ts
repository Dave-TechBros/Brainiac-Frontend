import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().trim().min(1, 'Email is required').email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

export const signupSchema = z.object({
  fullName: z.string().trim().min(2, 'Enter your full name').max(80),
  email: z.string().trim().min(1, 'Email is required').email('Enter a valid email address'),
  password: z.string().min(8, 'Use at least 8 characters').max(100),
  headline: z.string().trim().min(3, 'Add a short professional headline').max(140),
  city: z.string().trim().min(2, 'Enter your city'),
  state: z.string().min(1, 'Select your state'),
  terms: z.literal(true, { errorMap: () => ({ message: 'Accept the terms to continue' }) }),
})

export const recoverySchema = z.object({
  email: z.string().trim().min(1, 'Email is required').email('Enter a valid email address'),
})

export const postSchema = z.object({
  content: z.string().trim().min(1, 'Write something before posting').max(3000, 'Posts are limited to 3,000 characters'),
  topics: z.array(z.string()).max(5, 'Add at most 5 topics'),
  visibility: z.enum(['public', 'connections']),
})

export const ideaSchema = z.object({
  title: z.string().trim().min(6, 'Give your idea a clear title (at least 6 characters)').max(120),
  description: z.string().trim().min(20, 'Describe your idea in at least 20 characters').max(1200),
  problem: z.string().trim().min(15, 'Explain the problem you are solving (at least 15 characters)').max(1200),
  solution: z.string().trim().min(15, 'Explain your proposed solution (at least 15 characters)').max(1200),
  category: z.string().min(1, 'Select a category'),
  industry: z.string().trim().min(2, 'Enter an industry'),
  targetAudience: z.string().trim().min(5, 'Describe your target audience').max(300),
  stage: z.enum(['concept', 'prototype', 'mvp', 'launched', 'scaling']),
  requiredSkills: z.array(z.string().trim().min(1)).min(1, 'Add at least one required skill'),
  collaborationTypes: z.array(z.enum(['co-founder', 'investor', 'developer', 'designer', 'mentor', 'strategic-partner', 'distribution'])).min(1, 'Select at least one collaboration type'),
  location: z.object({ city: z.string(), state: z.string(), country: z.string() }).nullable(),
  remoteFriendly: z.boolean(),
  attachments: z.array(z.object({ id: z.string(), url: z.string(), name: z.string(), type: z.enum(['image', 'file']) })).default([]),
  visibility: z.enum(['public', 'connections']),
  fundingAmount: z.string().optional(),
})

export const profileSchema = z.object({
  fullName: z.string().trim().min(2, 'Enter your full name').max(80),
  headline: z.string().trim().min(3, 'Add a professional headline').max(140),
  bio: z.string().trim().max(1000),
  city: z.string().trim().min(2, 'Enter your city'),
  state: z.string().min(1, 'Select your state'),
  profession: z.string().trim().max(80),
  skillsText: z.string(),
  openToCollaboration: z.boolean(),
})

export const commentSchema = z.object({
  content: z.string().trim().min(1, 'Write a comment').max(1000),
})

export const reportSchema = z.object({
  reason: z.string().min(1, 'Select a reason'),
  details: z.string().trim().max(1000),
})

export const projectSchema = z.object({
  title: z.string().trim().min(3, 'Enter a project title').max(120),
  description: z.string().trim().min(10, 'Add a short description').max(1000),
  status: z.enum(['planning', 'active', 'completed']),
})
