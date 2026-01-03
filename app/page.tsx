'use client';

import { useState, useEffect, useMemo } from 'react';
import { Game, Platform } from '@/types/game';
import { initialGames } from '@/data/games';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import GameGrid from '@/components/GameGrid';
import FilterBar from '@/components/FilterBar';
import AddGameModal from '@/components/AddGameModal';
import GameDetailModal from '@/components/GameDetailModal';

export default function Home() {
  // State for games list - use lazy initializer to load from localStorage
  const [games, setGames] = useState<Game[]>(() => {
    if (typeof window !== 'undefined') {
      const storedGames = localStorage.getItem('games');
      if (storedGames) {
        return JSON.parse(storedGames);
      }
      // If no stored games, use initial games and save them
      localStorage.setItem('games', JSON.stringify(initialGames));
      return initialGames;
    }
    return initialGames;
  });
  
  // State for search and filters
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState<Platform | 'All'>('All');
  
  // State for Add Game Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // State for Game Detail Modal
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  // Save games to localStorage whenever games array changes
  useEffect(() => {
    if (games.length > 0) {
      localStorage.setItem('games', JSON.stringify(games));
    }
  }, [games]);

  // Filter games based on search term and platform
  const filteredGames = useMemo(() => {
    return games.filter((game) => {
      // Search filter: match game ID, title, or description
      const matchesSearch =
        game.id.toString().includes(searchTerm.toLowerCase()) ||
        game.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        game.description.toLowerCase().includes(searchTerm.toLowerCase());

      // Platform filter
      const matchesPlatform =
        selectedPlatform === 'All' || game.platform === selectedPlatform;

      return matchesSearch && matchesPlatform;
    });
  }, [games, searchTerm, selectedPlatform]);

  // Get featured games for the hero section
  const featuredGames = useMemo(() => {
    return filteredGames.filter((game) => game.featured);
  }, [filteredGames]);

  // Get non-featured games
  const regularGames = useMemo(() => {
    return filteredGames.filter((game) => !game.featured);
  }, [filteredGames]);

  // Handle adding a new game
  const handleAddGame = (newGame: Omit<Game, 'id'>) => {
    // Generate a new ID (max existing ID + 1)
    const maxId = games.reduce((max, game) => Math.max(max, game.id), 0);
    const gameWithId: Game = {
      ...newGame,
      id: maxId + 1,
    };

    // Add new game to the list
    setGames([gameWithId, ...games]);
  };

  // Handle opening game detail modal
  const handleGameClick = (game: Game) => {
    setSelectedGame(game);
    setIsDetailModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Navigation Bar */}
      <Navbar
        onSearch={setSearchTerm}
        onAddGame={() => setIsModalOpen(true)}
      />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        {!searchTerm && selectedPlatform === 'All' && (
          <div className="mb-12">
            <div className="relative h-96 rounded-lg overflow-hidden bg-gradient-to-r from-blue-900 to-purple-900 mb-8">
              <div className="absolute inset-0 bg-black bg-opacity-40"></div>
              <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 tracking-tight">
                  Explore Game IDs
                </h1>
                <p className="text-xl text-zinc-200 max-w-2xl">
                  Browse, search, and manage your game collection by ID. 
                  Discover new titles and organize your gaming library with ease.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Filter Bar */}
        <FilterBar
          selectedPlatform={selectedPlatform}
          onPlatformChange={setSelectedPlatform}
        />

        {/* Search Results Info */}
        {searchTerm && (
          <div className="mb-6">
            <p className="text-zinc-400">
              Showing results for &quot;<span className="text-white font-semibold">{searchTerm}</span>&quot;
            </p>
          </div>
        )}

        {/* Featured Games Section */}
        {featuredGames.length > 0 && (
          <GameGrid games={featuredGames} title="Featured Games" onGameClick={handleGameClick} />
        )}

        {/* All Games Section */}
        {regularGames.length > 0 && (
          <GameGrid
            games={regularGames}
            title={featuredGames.length > 0 ? 'All Games' : 'Browse Games'}
            onGameClick={handleGameClick}
          />
        )}

        {/* No Results */}
        {filteredGames.length === 0 && (
          <div className="text-center py-16">
            <svg
              className="mx-auto h-16 w-16 text-zinc-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h3 className="mt-4 text-xl font-medium text-white">No games found</h3>
            <p className="mt-2 text-zinc-400">
              Try adjusting your search or filter to find what you&apos;re looking for.
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Add Game Modal */}
      <AddGameModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddGame={handleAddGame}
      />

      {/* Game Detail Modal with 3D */}
      <GameDetailModal
        game={selectedGame}
        isOpen={isDetailModalOpen}
        onClose={() => {
          setIsDetailModalOpen(false);
          setSelectedGame(null);
        }}
      />
    </div>
  );
}
