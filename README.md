# Search Algorithm Visualizer

A React-based interactive tool for visualizing pathfinding algorithms on a grid. This project demonstrates the working of popular search algorithms including BFS, DFS, Dijkstra, and A*.

## Features

- **25x25 Interactive Grid**: Click to draw walls, set start and goal positions
- **Multiple Algorithms**: Choose from BFS, DFS, Dijkstra, and A* algorithms
- **Real-time Animation**: Watch the search process unfold with customizable speed
- **AI Suggestion System**: Ge  t intelligent algorithm recommendations based on grid obstacle density
- **Random Maze Generation**: Generate complex mazes for testing
- **Statistics Panel**: View nodes visited and path length after each run
- **Responsive Design**: Built with Tailwind CSS for a clean, modern interface

## Algorithms Implemented

### Breadth-First Search (BFS)
- Explores nodes level by level
- Guarantees shortest path in unweighted grids
- Good for low-density obstacle environments

### Depth-First Search (DFS)
- Explores as far as possible along each branch
- Does not guarantee shortest path
- Can get stuck in deep branches

### Dijkstra's Algorithm
- Finds shortest path in weighted graphs
- Uses priority queue for efficient exploration
- Works well with varying edge weights

### A* Search
- Heuristic-based search algorithm
- Uses Manhattan distance heuristic
- Often faster than Dijkstra for pathfinding
- Recommended for high-density obstacle grids

## How to Use

1. **Set Start and Goal**: Use the mode buttons to place start (green) and goal (red) positions
2. **Draw Walls**: Click and drag to create obstacles (gray cells)
3. **Choose Algorithm**: Select from the dropdown menu
4. **Adjust Speed**: Use the slider to control animation speed
5. **Visualize**: Click "Start Visualization" to see the algorithm in action
6. **Generate Maze**: Use "Generate Maze" for random obstacle layouts
7. **Reset**: Clear the grid or reset just the path visualization

## AI Suggestions

The tool analyzes your grid and suggests the most appropriate algorithm:
- **High obstacle density (>30%)**: Recommends A* for efficient pathfinding
- **Low obstacle density**: Suggests BFS for optimal performance

## Technical Details

- **Framework**: React 19 with Vite
- **Styling**: Tailwind CSS
- **State Management**: React hooks
- **Performance**: Optimized with React.memo and efficient re-renders
- **Build Tool**: Vite for fast development and optimized production builds

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── algorithms/          # Algorithm implementations
│   ├── bfs.js
│   ├── dfs.js
│   ├── dijkstra.js
│   └── astar.js
├── components/          # React components
│   ├── Cell.jsx
│   ├── Grid.jsx
│   └── ControlPanel.jsx
├── utils/               # Helper functions
│   ├── constants.js
│   ├── helpers.js
│   └── index.css
├── App.jsx              # Main application
└── main.jsx             # Entry point
```
