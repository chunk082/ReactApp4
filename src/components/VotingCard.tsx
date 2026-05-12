import type { VotingItem } from '../data/votingItems'

type VotingCardProps = {
  item: VotingItem
  votes: number
  onVote: (itemId: string) => void
}

export function VotingCard({ item, votes, onVote }: VotingCardProps) {
  return (
    <article className="voting-card card h-100 border-0 shadow-sm">
      <div className="card-body d-flex flex-column">
        <div>
          <span className="badge text-bg-primary-subtle text-primary-emphasis mb-3">
            {item.category}
          </span>
          <h2 className="card-title h4 fw-bold">{item.title}</h2>
          <p className="card-text text-secondary">{item.description}</p>
        </div>

        <div className="card-actions mt-auto pt-4 d-flex align-items-center justify-content-between gap-3">
          {/* The accessible label gives screen readers the item name with its count. */}
          <span
            className="vote-count fw-bold"
            aria-label={`${item.title} vote count`}
          >
            {votes} {votes === 1 ? 'vote' : 'votes'}
          </span>
          <button
            type="button"
            className="btn btn-primary fw-semibold px-4"
            onClick={() => onVote(item.id)}
          >
            Vote
          </button>
        </div>
      </div>
    </article>
  )
}
