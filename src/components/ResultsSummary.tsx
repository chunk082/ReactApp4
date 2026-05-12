import { useVotes } from '../context/VoteContext'
import { votingItems } from '../data/votingItems'

export function ResultsSummary() {
  const { votes, totalVotes, resetVotes } = useVotes()
  // Compare the shared vote counts to find the current leader.
  const leadingItem = votingItems.reduce((leader, item) =>
    votes[item.id] > votes[leader.id] ? item : leader,
  )
  const leaderVotes = votes[leadingItem.id]

  return (
    <section
      className="results-summary card border-0 shadow-sm mt-4"
      aria-labelledby="results-title"
    >
      <div className="card-body d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 p-4">
      <div>
        <p className="eyebrow text-primary mb-2">Live results</p>
        <h2 id="results-title" className="h3 fw-bold mb-2">
          {totalVotes} total votes
        </h2>
        <p className="text-secondary mb-0">
          {leaderVotes > 0
            ? `${leadingItem.title} is currently leading with ${leaderVotes} ${
                leaderVotes === 1 ? 'vote' : 'votes'
              }.`
            : 'No votes have been submitted yet.'}
          </p>
        </div>

        <button
          type="button"
          className="btn btn-warning fw-semibold px-4"
          onClick={resetVotes}
        >
          Reset all votes
        </button>
      </div>
    </section>
  )
}
