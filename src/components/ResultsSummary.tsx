import { useVotes } from '../context/VoteContext'
import { votingItems } from '../data/votingItems'

export function ResultsSummary() {
  const { votes, totalVotes, resetVotes } = useVotes()
  const leadingItem = votingItems.reduce((leader, item) =>
    votes[item.id] > votes[leader.id] ? item : leader,
  )
  const leaderVotes = votes[leadingItem.id]

  return (
    <section className="results-summary" aria-labelledby="results-title">
      <div>
        <p className="eyebrow">Live results</p>
        <h2 id="results-title">{totalVotes} total votes</h2>
        <p>
          {leaderVotes > 0
            ? `${leadingItem.title} is currently leading with ${leaderVotes} ${
                leaderVotes === 1 ? 'vote' : 'votes'
              }.`
            : 'No votes have been submitted yet.'}
        </p>
      </div>

      <button type="button" className="secondary-button" onClick={resetVotes}>
        Reset all votes
      </button>
    </section>
  )
}
