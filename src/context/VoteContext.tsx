/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  type ReactNode,
  useContext,
  useMemo,
  useState,
} from 'react'
import { votingItems } from '../data/votingItems'

type VoteCounts = Record<string, number>

type VoteContextValue = {
  votes: VoteCounts
  totalVotes: number
  voteForItem: (itemId: string) => void
  resetVotes: () => void
}

const initialVotes = votingItems.reduce<VoteCounts>((votes, item) => {
  votes[item.id] = 0
  return votes
}, {})

const VoteContext = createContext<VoteContextValue | undefined>(undefined)

type VoteProviderProps = {
  children: ReactNode
}

export function VoteProvider({ children }: VoteProviderProps) {
  const [votes, setVotes] = useState<VoteCounts>(initialVotes)

  // Derive totalVotes from the current vote map so every component stays in sync.
  const totalVotes = useMemo(
    () => Object.values(votes).reduce((sum, count) => sum + count, 0),
    [votes],
  )

  function voteForItem(itemId: string) {
    // Copy the existing state before updating one item so React sees a new value.
    setVotes((currentVotes) => ({
      ...currentVotes,
      [itemId]: currentVotes[itemId] + 1,
    }))
  }

  function resetVotes() {
    setVotes(initialVotes)
  }

  return (
    <VoteContext.Provider
      value={{
        votes,
        totalVotes,
        voteForItem,
        resetVotes,
      }}
    >
      {children}
    </VoteContext.Provider>
  )
}

export function useVotes() {
  const context = useContext(VoteContext)

  if (!context) {
    // This guard makes setup mistakes easier to find during development.
    throw new Error('useVotes must be used inside a VoteProvider')
  }

  return context
}
