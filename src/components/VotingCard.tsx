import type { VotingItem } from '../data/votingItems'

type VotingCardProps = {
  item: VotingItem
  votes: number
  onVote: (itemId: string) => void
}

export function VotingCard({ item, votes, onVote }: VotingCardProps) {
  return (
    <article className="voting-card">
      <div>
        <span className="category">{item.category}</span>
        <h2>{item.title}</h2>
        <p>{item.description}</p>
      </div>

      <div className="card-actions">
        <span className="vote-count" aria-label={`${item.title} vote count`}>
          {votes} {votes === 1 ? 'vote' : 'votes'}
        </span>
        <button type="button" onClick={() => onVote(item.id)}>
          Vote
        </button>
      </div>
    </article>
  )
}
