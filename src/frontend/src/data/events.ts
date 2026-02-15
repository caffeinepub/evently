export interface Event {
  id: string;
  category: 'Music' | 'Workshop' | 'Community' | 'Seminar' | 'Sports' | 'Photography';
  price: string;
  title: string;
  description: string;
  organizer: string;
  included: string[];
  venue: string;
  amenities: string[];
}

export const events: Event[] = [
  {
    id: '1',
    category: 'Music',
    price: 'Free',
    title: 'Midnight Music Fest',
    description: 'An open-air night of live performances featuring local and indie bands, food stalls, and a high-energy crowd.',
    organizer: 'Evently Studios',
    included: ['Catering', 'Photography'],
    venue: 'City Open Grounds',
    amenities: ['Parking']
  },
  {
    id: '2',
    category: 'Workshop',
    price: '₱299',
    title: 'Creative Design Lab',
    description: 'A hands-on creative session focused on practical design skills, collaboration, and guided learning.',
    organizer: 'CreatePH',
    included: ['Certificates', 'Mentorship'],
    venue: 'CoLab Space',
    amenities: ['Wi-Fi']
  },
  {
    id: '3',
    category: 'Community',
    price: 'Free',
    title: 'Weekend Social Hangout',
    description: 'A relaxed meetup to connect with new people, enjoy casual activities, and unwind over the weekend.',
    organizer: 'Local Circle',
    included: ['Games', 'Snacks'],
    venue: 'Riverside Park',
    amenities: ['Open Area', 'Bike Friendly']
  },
  {
    id: '4',
    category: 'Seminar',
    price: '₱150',
    title: 'Entrepreneurship Basics',
    description: 'Learn the fundamentals of starting and managing a small business, with interactive sessions and real-world examples.',
    organizer: 'Startup Academy',
    included: ['Certificate', 'Q&A Support'],
    venue: 'Tech Hub Manila',
    amenities: ['Wi-Fi', 'Coffee']
  },
  {
    id: '5',
    category: 'Music',
    price: 'Free',
    title: 'Sunset Acoustic Session',
    description: 'Chill acoustic performances by local musicians at the beachside, perfect for relaxing and enjoying the evening.',
    organizer: 'Beach Vibes Collective',
    included: ['Food Stalls', 'Photography'],
    venue: 'Bayview Beach',
    amenities: ['Parking', 'Open Area']
  },
  {
    id: '6',
    category: 'Sports',
    price: '₱50',
    title: 'Morning Yoga & Run',
    description: 'Start your day with a refreshing yoga session followed by a community run in the park. Suitable for all skill levels.',
    organizer: 'Active Life PH',
    included: ['Trainer', 'Refreshments'],
    venue: 'Greenfield Park',
    amenities: ['Parking', 'Bike Friendly']
  },
  {
    id: '7',
    category: 'Photography',
    price: '₱499',
    title: 'Street Photography Walk',
    description: 'Explore the city streets while capturing stunning urban shots guided by a professional photographer. Bring your own camera.',
    organizer: 'SnapPH',
    included: ['Guided Walk', 'Tips & Tricks'],
    venue: 'Downtown District',
    amenities: ['Walking Route', 'Coffee Stop']
  }
];

export const categories = ['All', 'Music', 'Workshop', 'Community', 'Seminar', 'Sports', 'Photography'] as const;
