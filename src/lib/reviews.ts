// Customer reviews shown in the "What clients say" section.
//
// Only add reviews from real customers, with their permission, in their own
// words. The section stays hidden while this list is empty.
//
// Example:
// {
//   name: 'First name + last initial',
//   role: 'Gaming PC, 2025',
//   quote: 'What they actually said.',
//   rating: 5,
// },

export interface Review {
  name: string
  role: string
  quote: string
  rating: 1 | 2 | 3 | 4 | 5
}

export const reviews: Review[] = []
