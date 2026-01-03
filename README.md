# GameStore - Game ID Browser

A modern web application inspired by the Epic Games Store design style, focused on managing and browsing games by their ID numbers.

## ✨ New: Interactive 3D Game Details

Click any game to experience an immersive 3D detail view with:
- Real-time 3D graphics powered by Three.js
- Platform-specific animated objects (spheres, boxes, torus)
- Interactive camera controls (drag to rotate)
- Beautiful materials with metallic and glossy effects
- Auto-rotating scenes with floating animations

## Features

- 🎮 **Browse Game IDs**: View your game collection in a beautiful grid layout
- 🔍 **Search**: Search games by ID, title, or description
- 🎯 **Filter by Platform**: Filter games by PC, Console, or Mobile
- ➕ **Add New Games**: Easily add new game entries with a simple form
- ⭐ **Featured Games**: Highlight your favorite games
- 💾 **Local Storage**: All data persists in your browser's local storage
- 📱 **Responsive Design**: Fully responsive for desktop and mobile devices
- 🌙 **Dark Theme**: Gaming-style dark UI with bold typography
- 🎨 **3D Game Details**: Interactive 3D detail view with animated objects for each game
- 🌐 **Interactive 3D Scenes**: Platform-specific 3D objects (spheres, boxes, toruses) with auto-rotation

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **3D Graphics**: React Three Fiber, Three.js, @react-three/drei
- **Data Storage**: Browser localStorage

## Getting Started

### Prerequisites

- Node.js 18+ installed on your machine
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd project
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout with metadata
│   ├── page.tsx           # Main page component
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Navbar.tsx        # Navigation bar with search
│   ├── Footer.tsx        # Footer component
│   ├── GameCard.tsx      # Individual game card
│   ├── GameGrid.tsx      # Grid layout for games
│   ├── FilterBar.tsx     # Platform filter
│   ├── AddGameModal.tsx  # Modal for adding games
│   └── GameDetailModal.tsx  # 3D detail view modal
├── data/                 # Data files
│   └── games.ts          # Initial game data (12 sample games)
├── types/                # TypeScript type definitions
│   └── game.ts           # Game interface and types
└── public/               # Static assets
```

## How It Works

### Data Storage

The application uses browser localStorage to persist game data. When you first visit the site, it loads the initial 12 sample games. All changes (adding new games) are automatically saved to localStorage.

### Components Overview

#### Navbar
- Search bar for searching games by ID, title, or description
- "Add Game" button to open the add game modal
- Sticky positioning for easy access while scrolling

#### GameCard
- Displays game information: ID, title, description, platform
- Shows cover image with hover effects
- Platform badge with color coding (PC: blue, Console: purple, Mobile: green)
- Featured badge for highlighted games

#### FilterBar
- Filter games by platform (All, PC, Console, Mobile)
- Active filter is highlighted

#### AddGameModal
- Form to add new games
- Fields: title, description, platform, cover image URL, featured checkbox
- Validation for required fields
- Auto-generates unique game ID

#### GameGrid
- Responsive grid layout (1-4 columns based on screen size)
- Separate sections for featured and regular games
- Empty state when no games match filters

### Game Data Structure

```typescript
interface Game {
  id: number;              // Unique game ID
  title: string;           // Game title
  description: string;     // Short description
  platform: Platform;      // PC, Console, or Mobile
  coverImage: string;      // URL to cover image
  featured?: boolean;      // Optional featured flag
}
```

## Sample Data

The application comes with 12 pre-loaded sample games:
- Cyber Nexus 2077 (PC, Featured)
- Shadow Realm (Console, Featured)
- Velocity Racing (PC, Featured)
- Mystic Puzzle Quest (Mobile)
- Battle Royale Legends (PC, Featured)
- Space Odyssey (Console)
- Dragon Wars (Console)
- Pixel Heroes (Mobile)
- Survival Island (PC)
- Horror Mansion (Console)
- City Builder Pro (Mobile)
- Ninja Strike Force (PC)

## Extending the Application

The application is designed to be easily extensible. Here are some ideas for future enhancements:

### Potential Features

- **User Authentication**: Add user accounts to save data to a backend
- **Game Details Page**: Detailed view for each game with more information
- **Achievements System**: Track achievements for each game
- **Tags/Categories**: Additional categorization beyond platforms
- **Ratings & Reviews**: Allow users to rate and review games
- **Social Features**: Share games with friends
- **Advanced Filters**: Filter by genre, release date, rating, etc.
- **Sort Options**: Sort by title, ID, date added, rating
- **Image Upload**: Upload custom images instead of URLs
- **Export/Import**: Export game library to JSON or import from file
- **Dark/Light Mode Toggle**: Add theme switching capability

### Code Structure for Extensions

The code is organized to make extensions straightforward:

1. **Types**: Add new interfaces in `/types/game.ts`
2. **Components**: Create new components in `/components/`
3. **Data**: Modify data structure in `/data/games.ts`
4. **State Management**: The main page uses React hooks; can be upgraded to Context API or Redux if needed
5. **Storage**: Currently uses localStorage; can be swapped for a backend API

## Documentation

- **[USAGE-GUIDE.md](./USAGE-GUIDE.md)** - Complete user guide
- **[3D-FEATURES.md](./3D-FEATURES.md)** - Technical 3D documentation
- **[FEATURES.md](./FEATURES.md)** - Feature breakdown

## Browser Compatibility

- Chrome/Edge: ✅ Fully supported (WebGL for 3D)
- Firefox: ✅ Fully supported (WebGL for 3D)
- Safari: ✅ Fully supported (WebGL for 3D)
- Mobile browsers: ✅ Fully supported (3D with reduced performance)

## License

This project is open source and available under the MIT License.

## Credits

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- 3D graphics powered by [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) and [Three.js](https://threejs.org/)
- Sample images from [Unsplash](https://unsplash.com/)
- Design inspired by Epic Games Store
