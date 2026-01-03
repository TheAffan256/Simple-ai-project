'use client';

import { Platform } from '@/types/game';

interface FilterBarProps {
  selectedPlatform: Platform | 'All';
  onPlatformChange: (platform: Platform | 'All') => void;
}

// Filter bar component for filtering games by platform
export default function FilterBar({
  selectedPlatform,
  onPlatformChange,
}: FilterBarProps) {
  const platforms: (Platform | 'All')[] = ['All', 'PC', 'Console', 'Mobile'];

  return (
    <div className="mb-8">
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-zinc-400 font-semibold">Filter by Platform:</span>
        
        {platforms.map((platform) => (
          <button
            key={platform}
            onClick={() => onPlatformChange(platform)}
            className={`px-4 py-2 rounded-md font-semibold text-sm transition ${
              selectedPlatform === platform
                ? 'bg-blue-600 text-white'
                : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
            }`}
          >
            {platform}
          </button>
        ))}
      </div>
    </div>
  );
}
