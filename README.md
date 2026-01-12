# Rock Paper Scissors Game

A modern, interactive Rock Paper Scissors game built with React. This is an arcade-style mini-project that showcases React fundamentals with a beautiful, responsive UI.

## Features

✨ **Modern UI Design**
- Dark theme with soft gradients and smooth animations
- Retro Press Start 2P font for the title
- Poppins font for all UI elements
- Fully responsive design (desktop, tablet, mobile)

🎮 **Game Features**
- Three interactive buttons: Rock, Paper, Scissors
- Hover and click animations for better UX
- Computer AI that makes random choices
- Real-time result display (Win, Lose, Draw)
- Color-coded results (green for win, red for lose, yellow for draw)
- Live scoreboard tracking:
  - Player Score
  - Computer Score
  - Total Rounds Played

🎨 **Design Highlights**
- Card-style layout centered on the screen
- Large, rounded buttons with scale-up hover effects
- Smooth CSS transitions and animations
- Soft shadows and subtle visual depth
- Icon-based choice representation (✊ ✋ ✌️)

## Getting Started

### Installation

1. Navigate to the project directory:
```bash
cd Rps
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The game will open in your browser at `http://localhost:3000`

## How to Play

1. Click on **Rock**, **Paper**, or **Scissors** button
2. The computer will make its choice
3. The result will be displayed with:
   - Your choice and the computer's choice
   - The outcome (Win, Lose, or Draw)
   - Score updates
4. Play multiple rounds to build up your score
5. Click **Reset Game** to start over

## Game Rules

- **Rock** beats **Scissors** ✊ > ✌️
- **Paper** beats **Rock** ✋ > ✊
- **Scissors** beats **Paper** ✌️ > ✋
- Same choice = Draw

## Technologies Used

- **React 18** - UI library
- **React Hooks (useState)** - State management
- **CSS3** - Styling with gradients, animations, and responsive design
- **Google Fonts** - Poppins and Press Start 2P fonts

## Project Structure

```
Rps/
├── public/
│   ├── index.html
│   ├── manifest.json
│   └── robots.txt
├── src/
│   ├── App.js (Main game component)
│   ├── App.css (Game styling)
│   ├── index.js (React entry point)
│   ├── index.css (Global styles)
│   └── setupTests.js
├── package.json
└── README.md
```

## Code Highlights

### State Management
The game uses React's `useState` hook to manage:
- Current player and computer choices
- Game result (win/lose/draw)
- Score tracking
- Rounds played

### Game Logic
- Computer choice is randomly generated from rock, paper, scissors
- Winner is determined using game rules
- Scores update automatically based on results

### Responsive Design
- Mobile-first approach
- Breakpoints at 768px and 480px
- Flexible layouts using CSS Flexbox
- Touch-friendly button sizes

## Accessibility

- Semantic HTML structure
- ARIA labels for buttons
- Keyboard accessible
- High contrast colors for readability
- Clear visual feedback for interactions

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

Possible improvements:
- Add local storage to persist scores
- Implement difficulty levels
- Add sound effects
- Multiplayer mode
- Statistics and game history
- Themes (light/dark mode toggle)

## License

This project is open source and available for educational purposes.

## Author

Created as a React mini-project to demonstrate:
- React functional components
- State management with hooks
- CSS animations and responsive design
- Game logic implementation
- User interaction handling
