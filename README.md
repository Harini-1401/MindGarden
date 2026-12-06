# 🌿 MindGarden — Grow Your Happiness

> *Small Steps. Beautiful Growth.*

A complete, playable cozy gardening browser game built with React, TypeScript, and Vite. Complete self-care challenges, earn virtual rewards, plant and grow a garden, unlock new areas, and collect achievements — all in your browser with no account needed.

---

## Screenshots

> Run `npm run dev` and open `http://localhost:5173` to see it live.

---

## Features

### 🌱 Core Gameplay Loop
- Complete self-care challenges → Earn seeds, water drops, and sunshine points
- Buy seeds from the Garden Shop → Plant them in your garden plots
- Water plants to advance them through four growth stages → Harvest mature plants for bonus seeds
- Spend sunshine points to unlock new garden areas and rare plant species

### 🌸 My Garden
- Visual garden scene with animated sky, clouds, sun, fence, and path
- Six garden areas: Main Garden, Flower Meadow, Butterfly Garden, Peaceful Pond, Greenhouse, and Tree Grove
- Each area has its own illustrated background and atmosphere
- Click any empty plot to open the seed selector and plant
- Water and harvest buttons appear directly on each plot tile
- Owned decorations (bench, fountain, birdhouse, etc.) are displayed in the garden

### ✅ Daily Challenges
- 20 challenges across five categories: Mindfulness, Gratitude, Physical, Creativity, and Social Connection
- Each challenge shows its reward, difficulty, and an optional alternative activity
- Challenges can only be completed once per day — no duplicate rewards
- No penalties for skipping; every activity is voluntary
- Daily progress bar and running all-time total

### 🛍️ Garden Shop
- 15 purchasable items organised into Flowers, Trees, Decorations, and Accessories
- Prices in in-game currency only — no real money
- Live balance check prevents purchases the player cannot afford

### 🌱 Seed Collection
- View all seven plant species with rarity ratings (Common, Uncommon, Rare)
- Locked plants show their unlock cost and requirement
- Unlock plants using sunshine points earned through gameplay

### 🏆 Achievements
- 16 badges that unlock automatically as conditions are met
- Achievement popup celebration when a new badge is earned
- Badges cover planting, watering, challenge completion, mini-games, and garden exploration

### 🎮 Mini-Games
**Memory Bloom** — card-matching game with Easy (4 pairs), Medium (6 pairs), and Hard (8 pairs) difficulties. Tracks moves and time. Awards 10–20 seeds on completion.

**Garden Puzzle** — arrange garden elements in the correct order using up/down arrows. Three puzzle themes: Plant Life Cycle, Morning Garden Routine, and Garden Seasons. Awards 12 seeds on completion.

### 📊 My Progress
- Stats dashboard: challenges completed, plants grown, plants watered, seeds collected, areas unlocked, achievements earned, mini-games completed
- Visual progress bars for each stat
- Garden journey timeline showing key milestones with timestamps

### ⚙️ Settings
- Customisable player display name
- Sound effects toggle
- Background music toggle
- Animations toggle
- Full game reset with confirmation prompt (type "reset" to confirm)

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React | 18 | UI framework |
| TypeScript | 5 | Type safety |
| Vite | 6 | Build tool and dev server |
| Tailwind CSS | 3 | Styling and design system |
| React Router | 6 | Client-side routing |
| Lucide React | 0.469 | Icons |
| localStorage | — | Game state persistence |

No backend. No database. No authentication. No external API keys required.

---

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm 9 or later

### Install

```bash
cd mindgarden
npm install
```

### Development server

```bash
npm run dev
```

Opens at `http://localhost:5173`

### Production build

```bash
npm run build
```

Output goes to `dist/`. Serve with any static file host.

### Preview production build

```bash
npm run preview
```

---

## Project Structure

```
mindgarden/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── App.tsx                   # Router and providers
    ├── main.tsx                  # Entry point
    ├── index.css                 # Global styles and animations
    │
    ├── types/
    │   └── index.ts              # All TypeScript interfaces
    │
    ├── context/
    │   └── GameContext.tsx       # Global game state and all actions
    │
    ├── data/
    │   ├── plants.ts             # Plant definitions
    │   ├── challenges.ts         # Daily challenge definitions
    │   ├── achievements.ts       # Achievement definitions
    │   ├── gardenAreas.ts        # Garden area definitions
    │   └── decorations.ts        # Shop item definitions
    │
    ├── utils/
    │   ├── gameLogic.ts          # Achievement checks, plant growth, area unlocks
    │   ├── dateUtils.ts          # Date formatting helpers
    │   └── storageUtils.ts       # localStorage read/write/clear
    │
    ├── hooks/
    │   └── useLocalStorage.ts    # Generic localStorage hook
    │
    ├── components/
    │   ├── Navbar.tsx            # Top nav with currency display
    │   ├── Toast.tsx             # Toast notification system
    │   ├── AchievementPopup.tsx  # Achievement unlock celebration
    │   ├── Modal.tsx             # Reusable modal dialog
    │   ├── ProgressBar.tsx       # Reusable progress bar
    │   ├── PlantSVG.tsx          # SVG plant illustrations (all stages)
    │   └── GardenPlotTile.tsx    # Individual garden plot with actions
    │
    ├── pages/
    │   ├── MyGarden.tsx          # Main garden scene
    │   ├── DailyChallenges.tsx   # Challenge list and completion
    │   ├── SeedCollection.tsx    # Plant catalogue and unlocks
    │   ├── GardenShop.tsx        # Shop with purchase flow
    │   ├── Achievements.tsx      # Badge collection
    │   ├── MyProgress.tsx        # Stats dashboard and timeline
    │   ├── MiniGames.tsx         # Mini-game hub
    │   ├── Settings.tsx          # Settings and game reset
    │   └── NotFound.tsx          # 404 page
    │
    └── games/
        ├── MemoryBloom.tsx       # Card matching game
        └── GardenPuzzle.tsx      # Ordering puzzle game
```

---

## Game Data

### Plants

| Name | Rarity | Seed Cost | Waters to Mature | Unlocked By Default |
|---|---|---|---|---|
| Sunflower | Common | 10 | 3 | ✅ |
| Daisy | Common | 8 | 2 | ✅ |
| Tulip | Common | 12 | 3 | ✅ |
| Rose | Uncommon | 20 | 4 | 🔒 15 ☀️ |
| Lavender | Uncommon | 18 | 3 | 🔒 20 ☀️ |
| Wildflower | Uncommon | 15 | 2 | 🔒 10 ☀️ |
| Little Tree | Rare | 30 | 5 | 🔒 30 ☀️ |

### Garden Areas

| Area | Unlock Cost | Requirement |
|---|---|---|
| Main Garden | Free | Available from start |
| Flower Meadow | 25 ☀️ | Grow 2 plants to maturity |
| Butterfly Garden | 40 ☀️ | Plant 5 different species |
| Peaceful Pond | 50 ☀️ | Complete 10 daily challenges |
| Greenhouse | 60 ☀️ | Earn 60 sunshine points |
| Tree Grove | 80 ☀️ | Unlock 4 other areas |

### Challenge Categories

| Category | Challenges | Reward Type |
|---|---|---|
| Mindfulness | 4 | Water drops |
| Gratitude | 4 | Seeds and sunshine points |
| Physical | 5 | Mixed |
| Creativity | 4 | Sunshine points |
| Social Connection | 3 | Sunshine points |

---

## Game State Persistence

All progress is saved to `localStorage` under the key `mindgarden_v1` on every state change. The saved data includes:

- Player name and profile
- Seed, water drop, and sunshine point balances
- Seed inventory per plant species
- Garden plot states (plant, growth stage, water count)
- Unlocked areas and decorations placed
- Daily challenge completion (resets each day)
- All-time challenge history (used for achievement tracking)
- Achievement unlock status and timestamps
- Mini-game completion counts
- Settings

The game handles missing or malformed saved data gracefully by falling back to defaults.

---

## Accessibility

- Semantic HTML with ARIA roles and labels on interactive elements
- Keyboard navigation supported throughout (Enter/Space on buttons and plot tiles)
- `role="switch"` on toggle controls in Settings
- `role="progressbar"` with aria attributes on progress bars
- `role="dialog"` and `aria-modal` on modal dialogs
- `role="alert"` with `aria-live` on toast notifications
- `prefers-reduced-motion` media query disables all CSS animations
- Colour contrast meets WCAG AA for primary text and controls

---

## Wellness Disclaimer

MindGarden is a creative game designed to gently encourage self-care habits through positive, low-pressure gameplay. It does not diagnose, treat, or cure any health condition. The challenges are voluntary suggestions, not prescriptions. If you are struggling with your mental health, please speak to a qualified healthcare professional.

---

## Known Limitations

- **No audio files bundled.** The sound and music toggles are functional but the game ships without audio assets. All gameplay is fully accessible without sound.
- **Challenge history resets on new day** for the daily view, but cumulative all-time completions (used for multi-day achievements) persist correctly.
- **Plant illustrations** are SVG/CSS rather than hand-painted raster artwork.
- **No cloud sync.** Progress is local to the browser and device. Clearing browser data will erase the save.

---

## License

MIT — free to use, modify, and distribute.
