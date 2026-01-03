'use client';

import { Game } from '@/types/game';
import Image from 'next/image';

interface GameCardProps {
  game: Game;
  onClick?: (game: Game) => void;
}

// Individual game card component displaying game information
export default function GameCard({ game, onClick }: GameCardProps) {
  // Platform badge color based on platform type
  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'PC':
        return 'bg-blue-600';
      case 'Console':
        return 'bg-purple-600';
      case 'Mobile':
        return 'bg-green-600';
      default:
        return 'bg-zinc-600';
    }
  };

  return (
    <div 
      className="group relative bg-zinc-900 rounded-lg overflow-hidden hover:ring-2 hover:ring-blue-500 transition-all duration-300 cursor-pointer"
      onClick={() => onClick?.(game)}
    >
      {/* Game Cover Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-zinc-800">
        <Image
          src={game.coverImage}
          alt={game.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        
        {/* Platform Badge */}
        <div className="absolute top-3 right-3">
          <span
            className={`${getPlatformColor(
              game.platform
            )} text-white text-xs font-semibold px-3 py-1 rounded-full`}
          >
            {game.platform}
          </span>
        </div>

        {/* Featured Badge */}
        {game.featured && (
          <div className="absolute top-3 left-3">
            <span className="bg-yellow-500 text-black text-xs font-bold px-3 py-1 rounded-full">
              FEATURED
            </span>
          </div>
        )}
      </div>

      {/* Game Information */}
      <div className="p-4">
        {/* Game ID */}
        <div className="text-zinc-500 text-sm font-mono mb-2">
          ID: {game.id}
        </div>

        {/* Game Title */}
        <h3 className="text-white font-bold text-lg mb-2 line-clamp-1 group-hover:text-blue-400 transition">
          {game.title}
        </h3>

        {/* Game Description */}
        <p className="text-zinc-400 text-sm line-clamp-2 mb-4">
          {game.description}
        </p>

        {/* Action Button */}
        <button 
          className="w-full bg-zinc-800 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded transition"
          onClick={(e) => {
            e.stopPropagation();
            onClick?.(game);
          }}
        >
          View Details
        </button>
      </div>
    </div>
  );
}
