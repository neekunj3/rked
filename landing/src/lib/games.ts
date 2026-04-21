import { Gamepad2, Star, Shield, Crown, Zap, Layers, TrendingUp, Trophy, Users, Cpu } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type GameCategory = 'ALL' | 'CRASH' | 'SLOTS' | 'RACE' | 'BATTLE' | 'DROP' | 'LIMIT';

export type Game = {
  id: number;
  title: string;
  icon: LucideIcon;
  color: string;
  reward: string;
  type: GameCategory;
  players: string;
  desc: string;
  hot?: boolean;
};

export const GAMES: Game[] = [
  { id: 1,  title: 'Rocket Stake',  icon: Gamepad2,    color: 'bg-primary',      reward: '200x',     type: 'CRASH',  players: '4.2K',  desc: 'Ride the rocket — cash out before it crashes.',          hot: true  },
  { id: 2,  title: 'Moon Rewards',  icon: Star,        color: 'bg-secondary',    reward: 'Instant',  type: 'SLOTS',  players: '8.1K',  desc: 'Spin for instant on-chain rewards every round.',         hot: true  },
  { id: 3,  title: 'Rabbit Run',    icon: Shield,      color: 'bg-tertiary',     reward: '50%+',     type: 'RACE',   players: '2.3K',  desc: 'Race your rabbit to the finish for split-second wins.'          },
  { id: 4,  title: 'Elite Clash',   icon: Crown,       color: 'bg-indigo-600',   reward: 'VIP',      type: 'BATTLE', players: '1.9K',  desc: 'Head-to-head skill battles with VIP prize pools.',       hot: true  },
  { id: 5,  title: 'Cyber Mint',    icon: Zap,         color: 'bg-purple-600',   reward: 'Drops',    type: 'DROP',   players: '3.7K',  desc: 'Mint rare on-chain drops with every play session.'              },
  { id: 6,  title: 'Vault Strike',  icon: Layers,      color: 'bg-emerald-600',  reward: '1000x',    type: 'LIMIT',  players: '900',   desc: 'High-stakes precision play with massive multipliers.'    },
  { id: 7,  title: 'Trend Surge',   icon: TrendingUp,  color: 'bg-rose-500',     reward: '150x',     type: 'CRASH',  players: '5.5K',  desc: 'Predict the surge — your timing is your edge.',          hot: true  },
  { id: 8,  title: 'Trophy Hunt',   icon: Trophy,      color: 'bg-amber-500',    reward: 'Tokens',   type: 'RACE',   players: '1.1K',  desc: 'Compete in timed hunts for on-chain trophy NFTs.'               },
  { id: 9,  title: 'Guild Wars',    icon: Users,       color: 'bg-sky-600',      reward: 'Pool',     type: 'BATTLE', players: '6.8K',  desc: 'Guilds of 5 compete for shared community reward pools.' , hot: true  },
  { id: 10, title: 'Core Breach',   icon: Cpu,         color: 'bg-fuchsia-600',  reward: '500x',     type: 'LIMIT',  players: '740',   desc: 'Drill through layers of the core for escalating wins.'          },
  { id: 11, title: 'Sol Spin',      icon: Star,        color: 'bg-secondary',    reward: 'Instant',  type: 'SLOTS',  players: '12K',   desc: 'Solana-native slots — settled in under 400ms.',          hot: true  },
  { id: 12, title: 'Power Drop',    icon: Zap,         color: 'bg-primary',      reward: 'Airdrop',  type: 'DROP',   players: '2.2K',  desc: 'Stake to qualify for weekly protocol airdrops.'                 },
];
