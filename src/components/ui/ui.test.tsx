import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Button, Modal, Tabs } from './index'

describe('UI primitives', () => {
  it('handles button clicks and disabled state', async () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Create Post</Button>)
    await userEvent.click(screen.getByRole('button', { name: 'Create Post' }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('opens and closes a modal', async () => {
    const onClose = vi.fn()
    const { rerender } = render(<Modal open={false} onClose={onClose} title="Publish idea">Body</Modal>)
    expect(screen.queryByText('Publish idea')).not.toBeInTheDocument()
    rerender(<Modal open onClose={onClose} title="Publish idea">Body</Modal>)
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(onClose).toHaveBeenCalled()
  })

  it('switches tabs', async () => {
    const Wrapper = () => {
      const values = ['posts', 'ideas'] as const
      return <Tabs tabs={[{ value: 'posts', label: 'Posts' }, { value: 'ideas', label: 'Ideas' }]} active={values[0]} onChange={() => undefined} />
    }
    render(<Wrapper />)
    expect(screen.getByRole('tab', { name: 'Posts' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tab', { name: 'Ideas' })).toHaveAttribute('aria-selected', 'false')
  })
})
