import { describe, expect, it } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { PostCard } from './PostCard'
import { signInAs } from '@/test/setup'
import { renderWithProviders } from '@/test/utils'
import { getDb } from '@/services/mock/db'

describe('PostCard', () => {
  it('renders author and content and toggles reactions and save', async () => {
    signInAs()
    renderWithProviders(<PostCard post={structuredClone(getDb().posts[0])} />)
    expect(await screen.findByText(/Spent the week talking to 18 shop owners/)).toBeInTheDocument()

    const like = screen.getByRole('button', { name: 'Like' })
    expect(like).toHaveTextContent('84')
    await userEvent.click(like)
    await waitFor(() => expect(like).toHaveTextContent('85'))
    expect(like).toHaveAttribute('aria-pressed', 'true')

    const save = screen.getByRole('button', { name: 'Save post' })
    await userEvent.click(save)
    await waitFor(() => expect(screen.getByRole('button', { name: 'Remove from saved' })).toHaveAttribute('aria-pressed', 'true'))
  })

  it('reveals inline comments when toggled', async () => {
    signInAs()
    renderWithProviders(<PostCard post={structuredClone(getDb().posts[1])} />)
    await userEvent.click(screen.getByRole('button', { name: /Comment/ }))
    expect(await screen.findByPlaceholderText('Add a thoughtful comment...')).toBeInTheDocument()
  })
})
