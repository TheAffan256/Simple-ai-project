'use client';

import { useState } from 'react';
import { Game, Platform } from '@/types/game';

interface AddGameModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddGame: (game: Omit<Game, 'id'>) => void;
}

// Modal component for adding new game entries
export default function AddGameModal({
  isOpen,
  onClose,
  onAddGame,
}: AddGameModalProps) {
  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [platform, setPlatform] = useState<Platform>('PC');
  const [coverImage, setCoverImage] = useState('');
  const [featured, setFeatured] = useState(false);

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate form fields
    if (!title || !description || !coverImage) {
      alert('Please fill in all required fields');
      return;
    }

    // Create new game object
    const newGame: Omit<Game, 'id'> = {
      title,
      description,
      platform,
      coverImage,
      featured,
    };

    // Call parent function to add game
    onAddGame(newGame);

    // Reset form
    setTitle('');
    setDescription('');
    setPlatform('PC');
    setCoverImage('');
    setFeatured(false);

    // Close modal
    onClose();
  };

  // Don't render if modal is not open
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-75 transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-zinc-900 rounded-lg max-w-md w-full p-6 shadow-xl">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-zinc-400 hover:text-white transition"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          {/* Modal Header */}
          <h2 className="text-2xl font-bold text-white mb-6">Add New Game</h2>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Game Title Input */}
            <div>
              <label className="block text-sm font-semibold text-zinc-300 mb-2">
                Game Title *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-md text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                placeholder="Enter game title"
                required
              />
            </div>

            {/* Game Description Input */}
            <div>
              <label className="block text-sm font-semibold text-zinc-300 mb-2">
                Description *
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-md text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
                placeholder="Enter game description"
                rows={3}
                required
              />
            </div>

            {/* Platform Select */}
            <div>
              <label className="block text-sm font-semibold text-zinc-300 mb-2">
                Platform *
              </label>
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value as Platform)}
                className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-md text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              >
                <option value="PC">PC</option>
                <option value="Console">Console</option>
                <option value="Mobile">Mobile</option>
              </select>
            </div>

            {/* Cover Image URL Input */}
            <div>
              <label className="block text-sm font-semibold text-zinc-300 mb-2">
                Cover Image URL *
              </label>
              <input
                type="url"
                value={coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
                className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-md text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                placeholder="https://example.com/image.jpg"
                required
              />
            </div>

            {/* Featured Checkbox */}
            <div className="flex items-center">
              <input
                type="checkbox"
                id="featured"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="h-4 w-4 text-blue-600 bg-zinc-800 border-zinc-700 rounded focus:ring-blue-500"
              />
              <label htmlFor="featured" className="ml-2 text-sm text-zinc-300">
                Mark as Featured
              </label>
            </div>

            {/* Form Actions */}
            <div className="flex gap-3 mt-6">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-white font-semibold py-2 px-4 rounded-md transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition"
              >
                Add Game
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
