import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'
import '@testing-library/jest-dom/vitest'
import App from '../App'

afterEach(() => {
  cleanup()
})

describe('ReactApp4 Voting App', () => {
  it('displays the voting items', () => {
    render(<App />)

    expect(
      screen.getByText('Spider-Man: Into the Spider-Verse'),
    ).toBeInTheDocument()
    expect(screen.getByText('Atomic Habits')).toBeInTheDocument()
    expect(screen.getByText('Figma')).toBeInTheDocument()
    expect(screen.getByText('React')).toBeInTheDocument()
  })

  it('increases the total vote count when a user votes', async () => {
    const user = userEvent.setup()

    render(<App />)

    const voteButtons = screen.getAllByRole('button', { name: 'Vote' })
    await user.click(voteButtons[0])

    expect(screen.getByText('1 total votes')).toBeInTheDocument()
  })

  it('resets all votes back to zero', async () => {
    const user = userEvent.setup()

    render(<App />)

    const voteButtons = screen.getAllByRole('button', { name: 'Vote' })
    await user.click(voteButtons[0])
    await user.click(voteButtons[1])

    expect(screen.getByText('2 total votes')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Reset all votes' }))

    expect(screen.getByText('0 total votes')).toBeInTheDocument()
  })
})
