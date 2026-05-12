export type VotingItem = {
  id: string
  title: string
  category: 'Movie' | 'Book' | 'Tech Tool'
  description: string
}

// Central data source for the reusable VotingCard components.
export const votingItems: VotingItem[] = [
  {
    id: 'spider-verse',
    title: 'Spider-Man: Into the Spider-Verse',
    category: 'Movie',
    description:
      'A fast, creative animated film that mixes strong storytelling with standout visual design.',
  },
  {
    id: 'atomic-habits',
    title: 'Atomic Habits',
    category: 'Book',
    description:
      'A practical book about building small routines that compound into larger improvements.',
  },
  {
    id: 'figma',
    title: 'Figma',
    category: 'Tech Tool',
    description:
      'A collaborative design tool that helps teams prototype interfaces and share feedback quickly.',
  },
  {
    id: 'react',
    title: 'React',
    category: 'Tech Tool',
    description:
      'A component-based UI library that makes it easier to reuse interface code across an app.',
  },
]
