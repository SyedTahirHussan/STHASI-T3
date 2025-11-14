export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export interface Thread {
  id: string
  title: string
  messages: Message[]
  createdAt: Date
  updatedAt: Date
}

export interface User {
  name: string
  avatar: string
  plan: 'Free' | 'Pro' | 'Enterprise'
}

export interface ChatCategory {
  id: string
  label: string
  icon: string
}

export interface SuggestionChip {
  id: string
  text: string
}

// Mock Data
export const mockUser: User = {
  name: 'Syed Tahir Hussan',
  avatar: '/avatar.png', // We'll use a placeholder
  plan: 'Free'
}

export const mockCategories: ChatCategory[] = [
  { id: '1', label: 'Create', icon: '✨' },
  { id: '2', label: 'Explore', icon: '🧭' },
  { id: '3', label: 'Code', icon: '💻' },
  { id: '4', label: 'Learn', icon: '🎓' }
]

export const mockSuggestions: SuggestionChip[] = [
  { id: '1', text: 'How does AI work?' },
  { id: '2', text: 'Are black holes real?' },
  { id: '3', text: 'How many Rs are in the word "strawberry"?' },
  { id: '4', text: 'What is the meaning of life?' }
]

export const mockThreads: Thread[] = [
  {
    id: '1',
    title: 'Promise.all vs Promise.allSettled',
    messages: [
      {
        id: 'm1',
        role: 'user',
        content: 'What is the difference between Promise.all and Promise.allSettled?',
        timestamp: new Date('2025-11-07T10:30:00')
      },
      {
        id: 'm2',
        role: 'assistant',
        content: 'Promise.all() rejects immediately if any promise rejects, while Promise.allSettled() waits for all promises to settle (either fulfill or reject) and returns their results.',
        timestamp: new Date('2025-11-07T10:30:05')
      }
    ],
    createdAt: new Date('2025-11-07T10:30:00'),
    updatedAt: new Date('2025-11-07T10:30:05')
  },
  {
    id: '2',
    title: 'React useEffect Cleanup Explanation',
    messages: [
      {
        id: 'm3',
        role: 'user',
        content: 'How does cleanup work in React useEffect?',
        timestamp: new Date('2025-11-07T14:15:00')
      },
      {
        id: 'm4',
        role: 'assistant',
        content: 'The cleanup function in useEffect runs before the component unmounts and before the effect runs again. It helps prevent memory leaks by cleaning up subscriptions, timers, or event listeners.',
        timestamp: new Date('2025-11-07T14:15:03')
      }
    ],
    createdAt: new Date('2025-11-07T14:15:00'),
    updatedAt: new Date('2025-11-07T14:15:03')
  },
  {
    id: '3',
    title: 'Black Holes: Reality Check',
    messages: [
      {
        id: 'm5',
        role: 'user',
        content: 'Are black holes real?',
        timestamp: new Date('2025-11-07T16:45:00')
      },
      {
        id: 'm6',
        role: 'assistant',
        content: 'Yes, black holes are real! They are regions of spacetime where gravity is so strong that nothing, not even light, can escape. Scientists have detected them through gravitational waves and even captured an image of one in 2019.',
        timestamp: new Date('2025-11-07T16:45:04')
      }
    ],
    createdAt: new Date('2025-11-07T16:45:00'),
    updatedAt: new Date('2025-11-07T16:45:04')
  }
]
