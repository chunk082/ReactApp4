# ReactApp4 Assignment

This project is a React, TypeScript, and Vite voting app created for the ReactApp4 assignment. The app focuses on reusable components, state management across components, Bootstrap styling, and unit testing.

## Assignment Requirements

The app allows users to:

- View voting items
- Click a vote button
- Increase the vote count for an item
- See total votes
- Reset all votes
- Reuse the same `VotingCard` component for every voting item

## How the Requirements Are Met

| Requirement | Implementation |
| --- | --- |
| View voting items | Voting data is stored in `src/data/votingItems.ts` and displayed by `VotingList.tsx`. |
| Reusable component | `VotingCard.tsx` is reused for every item in the voting list. |
| Vote button | Each `VotingCard` has a Bootstrap-styled `Vote` button. |
| Increase vote count | `VoteContext.tsx` manages vote state and updates counts when a user votes. |
| Total votes | `ResultsSummary.tsx` displays the total number of votes. |
| Reset votes | `ResultsSummary.tsx` includes a `Reset all votes` button. |
| Unit testing | Tests are included in `src/tests/App.test.tsx` and `src/tests/VotingCard.test.tsx`. |

## Important Files

```text
src/
  components/
    VotingCard.tsx
    VotingList.tsx
    ResultsSummary.tsx
  context/
    VoteContext.tsx
  data/
    votingItems.ts
  tests/
    App.test.tsx
    VotingCard.test.tsx
  App.tsx
  main.tsx
```

## State Management

The app uses React context in `src/context/VoteContext.tsx` to share vote data across components.

The context stores:

- the current vote count for each item
- the total number of votes
- a function to vote for an item
- a function to reset all votes

This allows `VotingList`, `VotingCard`, and `ResultsSummary` to work together without passing state through every component manually.

## Testing

The project uses Vitest and React Testing Library.

The tests check that:

- voting items display on the page
- the `VotingCard` component renders correctly
- clicking `Vote` calls the vote handler
- total votes increase after voting
- reset clears the vote count back to zero

Run the tests with:

```bash
npm test
```

## Running the App

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Then open the local URL shown in the terminal.

## Build and Lint

Check the production build:

```bash
npm run build
```

Run ESLint:

```bash
npm run lint
```

## Technologies Used

- React
- TypeScript
- Vite
- Bootstrap
- Vitest
- React Testing Library
