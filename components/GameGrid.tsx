'use client';

import { Game } from '@/types/game';
import GameCard from './GameCard';

interface GameGridProps {
  games: Game[];
  title?: string;
  onGameClick?: (game: Game) => void;
}

// Grid layout component for displaying multiple game cards
export default function GameGrid({ games, title, onGameClick }: GameGridProps) {
  return (
    <div className="mb-12">
      {/* Section Title */}
      {title && (
        <h2 className="text-3xl font-bold text-white mb-6">{title}</h2>
      )}

      {/* Games Grid */}
      {games.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {games.map((game) => (
            <GameCard key={game.id} game={game} onClick={onGameClick} />
          ))}
        </div>
      ) : (
        // Empty state when no games match filters
        <div className="text-center py-16">
          <svg
            className="mx-auto h-12 w-12 text-zinc-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
            />
          </svg>
          <h3 className="mt-4 text-lg font-medium text-white">No games found</h3>
          <p className="mt-2 text-zinc-400">
            Try adjusting your search or filter to find what you&apos;re looking for.
          </p>
        </div>
      )}
    </div>
  );
}
