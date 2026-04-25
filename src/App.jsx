import React, { useState, useEffect, useCallback, useMemo } from 'react';
import Grid from './components/Grid.jsx';
import ControlPanel from './components/ControlPanel.jsx';
import { createGrid, sleep, analyzeGrid, suggestAlgorithm, generateMaze } from './utils/helpers.js';
import { CELL_TYPES, ALGORITHMS, MODES, GRID_SIZE } from './utils/constants.js';
import { bfs } from './algorithms/bfs.js';
import { dfs } from './algorithms/dfs.js';
import { dijkstra } from './algorithms/dijkstra.js';
import { astar } from './algorithms/astar.js';

const App = () => {
  const [grid, setGrid] = useState(createGrid());
  const [grid2, setGrid2] = useState(createGrid()); // Parallel grid for comparison
  const [startNode, setStartNode] = useState(null);
  const [goalNode, setGoalNode] = useState(null);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState(ALGORITHMS.BFS);
  const [selectedAlgorithm2, setSelectedAlgorithm2] = useState(ALGORITHMS.ASTAR);
  const [isCompareMode, setIsCompareMode] = useState(false);
  const [mode, setMode] = useState(MODES.DRAW_WALLS);
  const [isVisualizing, setIsVisualizing] = useState(false);
  const [speed, setSpeed] = useState(25);
  const [stats, setStats] = useState(null);
  const [stats2, setStats2] = useState(null);
  const [isMousePressed, setIsMousePressed] = useState(false);

  // AI Suggestion Logic
  const { density } = useMemo(() => analyzeGrid(grid), [grid]);
  const suggestion = useMemo(() => suggestAlgorithm(density), [density]);

  const resetGrid = useCallback(() => {
    if (isVisualizing) return;
    const newGrid = createGrid();
    setGrid(newGrid);
    setGrid2(newGrid);
    setStartNode(null);
    setGoalNode(null);
    setStats(null);
    setStats2(null);
  }, [isVisualizing]);

  const generateRandomMaze = useCallback(() => {
    if (isVisualizing) return;
    const newGrid = generateMaze();
    setGrid(newGrid);
    setGrid2(newGrid);
    setStartNode(null);
    setGoalNode(null);
    setStats(null);
    setStats2(null);
  }, [isVisualizing]);

  const resetPath = useCallback(() => {
    if (isVisualizing) return;
    const reset = (prevGrid) => prevGrid.map(row =>
      row.map(cell => ({
        ...cell,
        type: (cell.type === CELL_TYPES.VISITED || cell.type === CELL_TYPES.PATH)
          ? CELL_TYPES.EMPTY
          : cell.type,
        isVisited: false,
        previousNode: null,
        distance: Infinity,
        f: Infinity, g: Infinity, h: 0
      }))
    );
    setGrid(reset);
    setGrid2(reset);
    setStats(null);
    setStats2(null);
  }, [isVisualizing]);

  const syncGridUpdate = (row, col, updates) => {
    const update = (prev) => {
      const newGrid = [...prev];
      newGrid[row] = [...newGrid[row]];
      newGrid[row][col] = { ...newGrid[row][col], ...updates };
      return newGrid;
    };
    setGrid(update);
    setGrid2(update);
  };

  const handleCellClick = useCallback((cell) => {
    if (isVisualizing) return;
    const { row, col } = cell;

    if (mode === MODES.SET_START) {
      if (startNode) {
        syncGridUpdate(startNode.row, startNode.col, { type: CELL_TYPES.EMPTY });
      }
      if (goalNode && goalNode.row === row && goalNode.col === col) setGoalNode(null);
      syncGridUpdate(row, col, { type: CELL_TYPES.START });
      setStartNode({ row, col });
    } else if (mode === MODES.SET_GOAL) {
      if (goalNode) {
        syncGridUpdate(goalNode.row, goalNode.col, { type: CELL_TYPES.EMPTY });
      }
      if (startNode && startNode.row === row && startNode.col === col) setStartNode(null);
      syncGridUpdate(row, col, { type: CELL_TYPES.GOAL });
      setGoalNode({ row, col });
    } else if (mode === MODES.DRAW_WALLS) {
      if (cell.type === CELL_TYPES.START || cell.type === CELL_TYPES.GOAL) return;
      const newType = cell.type === CELL_TYPES.WALL ? CELL_TYPES.EMPTY : CELL_TYPES.WALL;
      syncGridUpdate(row, col, { type: CELL_TYPES.WALL === newType ? CELL_TYPES.WALL : CELL_TYPES.EMPTY });
    }
  }, [grid, mode, startNode, goalNode, isVisualizing]);

  const handleCellMouseEnter = useCallback((cell) => {
    if (!isMousePressed || isVisualizing || mode !== MODES.DRAW_WALLS) return;
    if (cell.type === CELL_TYPES.START || cell.type === CELL_TYPES.GOAL) return;
    syncGridUpdate(cell.row, cell.col, { type: CELL_TYPES.WALL });
  }, [isMousePressed, isVisualizing, mode]);

  useEffect(() => {
    const handleMouseUp = () => setIsMousePressed(false);
    window.addEventListener('mouseup', handleMouseUp);
    return () => window.removeEventListener('mouseup', handleMouseUp);
  }, []);

  const animateAlgorithm = async (visitedNodes, path, gridSetter, statsSetter) => {
    // Visited
    for (const node of visitedNodes) {
      const isStartOrGoal = (node.row === startNode.row && node.col === startNode.col) || 
                           (node.row === goalNode.row && node.col === goalNode.col);
      if (!isStartOrGoal) {
        gridSetter(prev => {
          const newGrid = [...prev];
          newGrid[node.row] = [...newGrid[node.row]];
          newGrid[node.row][node.col] = { ...newGrid[node.row][node.col], type: CELL_TYPES.VISITED };
          return newGrid;
        });
        await sleep(speed);
      }
    }
    // Path
    for (const node of path) {
      const isStartOrGoal = (node.row === startNode.row && node.col === startNode.col) || 
                           (node.row === goalNode.row && node.col === goalNode.col);
      if (!isStartOrGoal) {
        gridSetter(prev => {
          const newGrid = [...prev];
          newGrid[node.row] = [...newGrid[node.row]];
          newGrid[node.row][node.col] = { ...newGrid[node.row][node.col], type: CELL_TYPES.PATH };
          return newGrid;
        });
        await sleep(speed * 2);
      }
    }
    statsSetter({ nodesVisited: visitedNodes.length, pathLength: path.length });
  };

  const runAlgorithm = async () => {
    if (!startNode || !goalNode || isVisualizing) return;
    setIsVisualizing(true);

    const solve = (algo, start, goal, currentGrid) => {
      const gridCopy = currentGrid.map(row => row.map(cell => ({ ...cell, isVisited: false, previousNode: null, distance: Infinity, f: Infinity, g: Infinity, h: 0 })));
      const sNode = gridCopy[start.row][start.col];
      const gNode = gridCopy[goal.row][goal.col];
      switch (algo) {
        case ALGORITHMS.BFS: return bfs(gridCopy, sNode, gNode);
        case ALGORITHMS.DFS: return dfs(gridCopy, sNode, gNode);
        case ALGORITHMS.DIJKSTRA: return dijkstra(gridCopy, sNode, gNode);
        case ALGORITHMS.ASTAR: return astar(gridCopy, sNode, gNode);
        default: return { visitedNodesInOrder: [], shortestPath: [] };
      }
    };

    const res1 = solve(selectedAlgorithm, startNode, goalNode, grid);
    
    if (isCompareMode) {
      const res2 = solve(selectedAlgorithm2, startNode, goalNode, grid2);
      await Promise.all([
        animateAlgorithm(res1.visitedNodesInOrder, res1.shortestPath, setGrid, setStats),
        animateAlgorithm(res2.visitedNodesInOrder, res2.shortestPath, setGrid2, setStats2)
      ]);
    } else {
      await animateAlgorithm(res1.visitedNodesInOrder, res1.shortestPath, setGrid, setStats);
    }

    setIsVisualizing(false);
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>Path Planning Pro</h1>
        <p>{isCompareMode ? 'Comparison Mode Active' : 'Explore search algorithms with high-performance visualization'}</p>
      </header>

      <main className="main-layout" style={{ maxWidth: isCompareMode ? '1600px' : '1200px' }}>
        <ControlPanel
          selectedAlgorithm={selectedAlgorithm}
          onAlgorithmChange={setSelectedAlgorithm}
          selectedAlgorithm2={selectedAlgorithm2}
          onAlgorithm2Change={setSelectedAlgorithm2}
          isCompareMode={isCompareMode}
          onCompareModeToggle={setIsCompareMode}
          onStartVisualization={runAlgorithm}
          onClearGrid={resetGrid}
          onResetPath={resetPath}
          onGenerateMaze={generateRandomMaze}
          speed={speed}
          onSpeedChange={setSpeed}
          mode={mode}
          onModeChange={setMode}
          isVisualizing={isVisualizing}
          suggestion={suggestion}
          stats={stats}
          stats2={stats2}
        />

        <div className="visualizer-container">
          {isCompareMode ? (
            <div className="compare-grids">
              <div className="grid-wrapper">
                <div className="grid-label">{selectedAlgorithm}</div>
                <Grid grid={grid} onCellClick={handleCellClick} onCellMouseEnter={handleCellMouseEnter} onCellMouseDown={() => setIsMousePressed(true)} />
              </div>
              <div className="grid-wrapper">
                <div className="grid-label">{selectedAlgorithm2}</div>
                <Grid grid={grid2} onCellClick={handleCellClick} onCellMouseEnter={handleCellMouseEnter} onCellMouseDown={() => setIsMousePressed(true)} />
              </div>
            </div>
          ) : (
            <Grid grid={grid} onCellClick={handleCellClick} onCellMouseEnter={handleCellMouseEnter} onCellMouseDown={() => setIsMousePressed(true)} />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;