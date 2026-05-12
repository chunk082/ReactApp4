import './App.css'
import { ResultsSummary } from './components/ResultsSummary'
import { VotingList } from './components/VotingList'
import { VoteProvider } from './context/VoteContext'

function App() {
  return (
    <VoteProvider>
      {/* VoteProvider keeps the vote counts available to every voting component. */}
      <main className="app-shell container py-5">
        <section
          className="app-heading p-4 p-md-5 mb-4 text-white"
          aria-labelledby="page-title"
        >
          <p className="eyebrow mb-2">ReactApp4 voting lab</p>
          <h1 id="page-title" className="display-4 fw-bold mb-3">
            Class favorites vote
          </h1>
          <p className="lead mb-0">
            Vote for the movie, book, or tech tool you would recommend most.
            The shared vote state updates every card and the summary below.
          </p>
        </section>

        <VotingList />
        <ResultsSummary />
      </main>
    </VoteProvider>
  )
}

export default App
