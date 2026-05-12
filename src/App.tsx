import './App.css'
import { ResultsSummary } from './components/ResultsSummary'
import { VotingList } from './components/VotingList'
import { VoteProvider } from './context/VoteContext'

function App() {
  return (
    <VoteProvider>
      <main className="app-shell">
        <section className="app-heading" aria-labelledby="page-title">
          <p className="eyebrow">ReactApp4 voting lab</p>
          <h1 id="page-title">Class favorites vote</h1>
          <p>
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
