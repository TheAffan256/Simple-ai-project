# GameStore Usage Guide

## Getting Started

### Running the Application

1. **Development Mode**
   ```bash
   npm run dev
   ```
   Open http://localhost:3000 in your browser

2. **Production Build**
   ```bash
   npm run build
   npm start
   ```

## Using the Application

### Browsing Games

1. **Homepage**
   - View all games in a grid layout
   - Featured games appear at the top
   - Scroll to see all available titles

2. **Search for Games**
   - Use the search bar in the navigation
   - Search by:
     - Game ID (e.g., "10001")
     - Title (e.g., "Cyber Nexus")
     - Description keywords
   - Results update in real-time

3. **Filter by Platform**
   - Click platform filter buttons below the hero section
   - Options: All, PC, Console, Mobile
   - Combine with search for refined results

### Viewing Game Details (3D Experience)

1. **Open Detail View**
   - Click anywhere on a game card, OR
   - Click the "View Details" button

2. **Explore the 3D Scene**
   - **Left Panel**: Interactive 3D visualization
     - Drag with mouse to rotate the view
     - Watch objects float and animate
     - Each platform has unique colors and objects:
       - PC: Blue geometric shapes
       - Console: Purple animated forms
       - Mobile: Green 3D objects
   - Scene auto-rotates when idle

3. **View Game Information**
   - **Right Panel**: Game details
   - **Overview Tab**:
     - Game description
     - Cover art display
   - **Details Tab**:
     - Game ID and platform
     - Status information
     - System requirements

4. **Close Detail View**
   - Click the X button (top right)
   - Click outside the modal (on the dark backdrop)
   - Press ESC key (browser default)

### Adding New Games

1. **Open Add Game Form**
   - Click "Add Game" button in navigation bar

2. **Fill in Game Details**
   - **Game Title** (required): Enter the game name
   - **Description** (required): Brief game description
   - **Platform** (required): Select from dropdown
     - PC
     - Console
     - Mobile
   - **Cover Image URL** (required): Link to an image
     - Use Unsplash or any image hosting
     - Example: https://images.unsplash.com/photo-...
   - **Featured** (optional): Check to mark as featured

3. **Submit**
   - Click "Add Game" to save
   - Click "Cancel" to discard
   - Game ID is auto-generated
   - New game appears at the top of the list
   - Data is saved to browser localStorage

### Understanding the Interface

#### Navigation Bar (Top)
- **GAMESTORE Logo**: Brand identity
- **Store/Library Links**: Navigation (decorative)
- **Search Bar**: Real-time game search
- **Add Game Button**: Opens add game form

#### Game Cards
- **Cover Image**: Game artwork
- **Platform Badge**: Top-right colored badge
- **Featured Badge**: Top-left yellow badge (if featured)
- **Game ID**: Unique identifier below image
- **Title**: Game name with hover effect
- **Description**: Brief summary (2 lines max)
- **View Details Button**: Opens 3D detail view

#### Footer (Bottom)
- Brand information
- Quick links
- Resources
- Social media links
- Copyright notice

### Tips and Tricks

1. **Search Tips**
   - Type partial game titles for quick results
   - Search by ID for exact matches
   - Clear search to see all games

2. **3D Interaction**
   - Drag slowly for smooth camera rotation
   - Let go to see auto-rotation resume
   - Different platforms = different 3D themes

3. **Organizing Your Library**
   - Use Featured flag for important games
   - Filter by platform to focus on specific types
   - Add descriptive titles and descriptions

4. **Data Persistence**
   - All games saved automatically
   - Data persists across browser sessions
   - Clear browser data to reset
   - No account needed

### Keyboard Shortcuts

- **ESC**: Close open modals
- **TAB**: Navigate between form fields
- **ENTER**: Submit forms (when focused)

### Responsive Design

**Desktop (1280px+)**
- 4 columns of game cards
- Full navigation visible
- Optimal 3D performance

**Tablet (768px - 1279px)**
- 2-3 columns of game cards
- Condensed navigation
- Good 3D performance

**Mobile (< 768px)**
- 1-2 columns of game cards
- Minimal navigation
- 3D detail view stacks vertically
- May experience slight 3D performance reduction

### Troubleshooting

#### Games Not Appearing
- Check if filters are applied
- Clear search bar
- Reload page to load from localStorage

#### 3D Scene Not Loading
- Ensure browser supports WebGL
- Check if hardware acceleration is enabled
- Try different browser (Chrome recommended)

#### Search Not Working
- Check spelling
- Try partial terms
- Clear filters

#### New Game Not Saving
- Verify all required fields are filled
- Check browser localStorage is enabled
- Try incognito mode to test

### Browser Requirements

**Minimum Requirements**
- Modern browser (Chrome, Firefox, Safari, Edge)
- JavaScript enabled
- WebGL support (for 3D features)
- LocalStorage enabled

**Recommended**
- Chrome 90+ or equivalent
- 4GB+ RAM
- Dedicated GPU for smooth 3D
- 1920x1080 resolution or higher

### Data Management

#### Exporting Your Games (Manual)
1. Open browser console (F12)
2. Type: `localStorage.getItem('games')`
3. Copy the JSON output
4. Save to a file

#### Importing Games (Manual)
1. Open browser console (F12)
2. Type: `localStorage.setItem('games', 'YOUR_JSON_HERE')`
3. Reload the page

#### Reset All Data
1. Open browser console (F12)
2. Type: `localStorage.clear()`
3. Reload the page
4. Initial sample games will load

### Performance Optimization

**For Better 3D Performance**
1. Close other browser tabs
2. Disable browser extensions
3. Use Chrome for best WebGL support
4. Update graphics drivers

**For Slower Devices**
- Avoid opening multiple detail views simultaneously
- Close detail view when done viewing
- Filter games to reduce number displayed

### Accessibility Features

- Keyboard navigation supported
- Semantic HTML structure
- Alt text on images
- Focus indicators on interactive elements
- Color-coded platform badges

### Getting Help

**Common Questions**
- Q: Can I edit or delete games?
  A: Not yet - feature planned for future update

- Q: Can I share my game library?
  A: Use the Share button (coming soon)

- Q: Is there a limit to how many games I can add?
  A: Limited by browser localStorage (typically ~5-10MB)

- Q: Can I use my own images?
  A: Yes, provide any publicly accessible image URL

- Q: Do I need an account?
  A: No, all data stored locally in your browser

## Advanced Usage

### Custom Game Categories
While only platform filtering exists now, you can:
- Use descriptive titles (e.g., "RPG - Shadow Realm")
- Add genre info in descriptions
- Use Featured flag for favorites

### Organizing Large Collections
- Group by platform
- Use consistent naming
- Add release years to descriptions
- Mark favorites as Featured

### Sharing Your Collection
- Export localStorage data
- Share JSON with friends
- Import on another device
- Create backups

## What's Next?

Planned features:
- Edit/Delete games
- Additional filters (genre, rating)
- Sort options
- Cloud sync
- User accounts
- Achievement tracking
- More 3D themes
- VR/AR support

## Feedback

This is an open-source project. Feel free to:
- Report bugs
- Suggest features
- Contribute code
- Share your game library

Enjoy browsing your game collection! 🎮
