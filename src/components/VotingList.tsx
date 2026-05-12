import { useVotes } from '../context/VoteContext'
import { votingItems } from '../data/votingItems'
import { VotingCard } from './VotingCard'

export function VotingList() {
  const { votes, voteForItem } = useVotes()

  return (
    <section className="row g-4" aria-label="Voting options">
      {/* Reuse the same VotingCard component for every item in votingItems. */}
      {votingItems.map((item) => (
        <div className="col-12 col-md-6" key={item.id}>
          <VotingCard item={item} votes={votes[item.id]} onVote={voteForItem} />
        </div>
      ))}
    </section>
  )
}
