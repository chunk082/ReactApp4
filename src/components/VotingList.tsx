import { useVotes } from '../context/VoteContext'
import { votingItems } from '../data/votingItems'
import { VotingCard } from './VotingCard'

export function VotingList() {
  const { votes, voteForItem } = useVotes()

  return (
    <section className="voting-list" aria-label="Voting options">
      {votingItems.map((item) => (
        <VotingCard
          key={item.id}
          item={item}
          votes={votes[item.id]}
          onVote={voteForItem}
        />
      ))}
    </section>
  )
}
