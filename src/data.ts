import { Influencer } from './types';

export const INFLUENCERS: Influencer[] = [
  {
    id: '1',
    name: 'Clara Russo',
    handle: '@clararusso',
    niche: 'Moda & Estilo',
    avatarColor: 'from-pink-400 to-rose-500',
    location: 'Palermo, Buenos Aires',
    followers: 145000,
    engagement: 4.8,
    platforms: ['instagram', 'tiktok'],
    costEstimation: 350,
    topCountry: 'Argentina (82%)',
    verified: true
  },
  {
    id: '2',
    name: 'Mateo Tech',
    handle: '@mateotech',
    niche: 'Tecnología & Gadgets',
    avatarColor: 'from-indigo-500 to-blue-600',
    location: 'Belgrano, Buenos Aires',
    followers: 82000,
    engagement: 5.6,
    platforms: ['youtube', 'instagram'],
    costEstimation: 260,
    topCountry: 'Argentina (78%)',
    verified: true
  },
  {
    id: '3',
    name: 'Sofi Cocina',
    handle: '@sofi.foodie',
    niche: 'Gastronomía & Viajes',
    avatarColor: 'from-amber-400 to-orange-500',
    location: 'Rosario, Santa Fe',
    followers: 210000,
    engagement: 4.2,
    platforms: ['tiktok', 'instagram'],
    costEstimation: 480,
    topCountry: 'Argentina (85%)',
    verified: true
  },
  {
    id: '4',
    name: 'Franco Play',
    handle: '@francoplay',
    niche: 'Gaming & Esports',
    avatarColor: 'from-purple-500 to-violet-600',
    location: 'Córdoba Capital, Córdoba',
    followers: 340000,
    engagement: 6.4,
    platforms: ['youtube', 'tiktok'],
    costEstimation: 750,
    topCountry: 'Argentina (71%)',
    verified: true
  },
  {
    id: '5',
    name: 'Agus Mindset',
    handle: '@agus.mindset',
    niche: 'Fitness & Bienestar',
    avatarColor: 'from-teal-400 to-emerald-500',
    location: 'Mendoza Capital, Mendoza',
    followers: 95000,
    engagement: 4.7,
    platforms: ['instagram'],
    costEstimation: 210,
    topCountry: 'Argentina (89%)',
    verified: true
  }
];

export const NICHES = [
  'Todos',
  'Moda & Estilo',
  'Tecnología & Gadgets',
  'Gastronomía & Viajes',
  'Gaming & Esports',
  'Fitness & Bienestar'
];
