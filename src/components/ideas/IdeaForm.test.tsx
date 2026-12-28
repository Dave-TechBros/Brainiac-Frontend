import { describe, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { IdeaForm } from './IdeaForm'
import { signInAs } from '@/test/setup'
import { renderWithProviders } from '@/test/utils'

describe('IdeaForm', () => {
  it('shows validation errors on empty submit', async () => {
    signInAs()
    renderWithProviders(<IdeaForm />)
    await userEvent.click(screen.getByRole('button', { name: 'Publish idea' }))
    expect(await screen.findByText(/Give your idea a clear title/)).toBeInTheDocument()
    expect(screen.getByText(/Select at least one collaboration type/)).toBeInTheDocument()
  })

  it('publishes a structured idea', async () => {
    signInAs()
    const onDone = vi.fn()
    renderWithProviders(<IdeaForm onDone={onDone} />)

    await userEvent.type(screen.getByPlaceholderText(/Shared solar cold-chain hubs/), 'Market solar kit')
    await userEvent.type(screen.getByPlaceholderText(/Summarise the opportunity/), 'Affordable shared solar for market stalls in Enugu.')
    await userEvent.type(screen.getByPlaceholderText(/What problem exists today/), 'Vendors rely on costly diesel generators.')
    await userEvent.type(screen.getByPlaceholderText(/How does your idea solve it/), 'Pooled solar kiosks with daily mobile-money payments.')
    await userEvent.selectOptions(screen.getByLabelText(/Category/), 'Clean Energy')
    await userEvent.type(screen.getByPlaceholderText(/e.g. Agriculture & Food/), 'Energy')
    await userEvent.type(screen.getByPlaceholderText(/Who is this for/), 'Market traders in Enugu')
    await userEvent.type(screen.getByLabelText('Add required skill'), 'Sales & BD')
    await userEvent.click(screen.getByRole('button', { name: 'Add' }))
    await userEvent.click(screen.getByRole('button', { name: 'Investor' }))

    await userEvent.click(screen.getByRole('button', { name: 'Publish idea' }))
    await waitFor(() => expect(onDone).toHaveBeenCalledWith(expect.stringMatching(/^i-/)))
  })
})
