import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import '@testing-library/jest-dom/vitest'
import { VotingCard } from '../components/VotingCard'
import type { VotingItem } from '../data/votingItems'

const testItem: VotingItem = {
  id: 'react',
  title: 'React',
  category: 'Tech Tool',
  description: 'A reusable UI library for component-based apps.',
}

afterEach(() => {
  cleanup()
})

describe('VotingCard', () => {
  it('renders item details and the current vote count', () => {
    render(<VotingCard item={testItem} votes={3} onVote={vi.fn()} />)

    expect(screen.getByRole('heading', { name: 'React' })).toBeInTheDocument()
    expect(screen.getByText('Tech Tool')).toBeInTheDocument()
    expect(screen.getByText('3 votes')).toBeInTheDocument()
  })

  it('calls onVote with the item id when the vote button is clicked', async () => {
    // The parent context owns state, so the card reports which item was clicked.
    const user = userEvent.setup()
    const onVote = vi.fn()

    render(<VotingCard item={testItem} votes={0} onVote={onVote} />)
    await user.click(screen.getByRole('button', { name: 'Vote' }))

    expect(onVote).toHaveBeenCalledWith('react')
  })
})
