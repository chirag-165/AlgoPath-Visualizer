import { CELL_TYPES, GRID_SIZE } from './constants.js';

export const createGrid = () => {
  const grid = [];
  for (let row = 0; row < GRID_SIZE; row++) {
    const currentRow = [];
    for (let col = 0; col < GRID_SIZE; col++) {
      currentRow.push({
        row,
        col,
        type: CELL_TYPES.EMPTY,
        distance: Infinity,
        isVisited: false,
        previousNode: null,
        f: 0,
        g: 0,
        h: 0
      });
    }
    grid.push(currentRow);
  }
  return grid;
};

export const getNeighbors = (grid, node) => {
  const neighbors = [];
  const { row, col } = node;
  const directions = [
    [0, 1], [1, 0], [0, -1], [-1, 0] // right, down, left, up
  ];

  for (const [dr, dc] of directions) {
    const newRow = row + dr;
    const newCol = col + dc;
    if (
      newRow >= 0 && newRow < GRID_SIZE &&
      newCol >= 0 && newCol < GRID_SIZE &&
      grid[newRow][newCol].type !== CELL_TYPES.WALL
    ) {
      neighbors.push(grid[newRow][newCol]);
    }
  }
  return neighbors;
};

export const getShortestPath = (finishNode) => {
  const shortestPath = [];
  let currentNode = finishNode;
  while (currentNode !== null) {
    shortestPath.unshift(currentNode);
    currentNode = currentNode.previousNode;
  }
  return shortestPath;
};

export const manhattanDistance = (nodeA, nodeB) => {
  return Math.abs(nodeA.row - nodeB.row) + Math.abs(nodeA.col - nodeB.col);
};

export const sleep = (ms) => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

export const analyzeGrid = (grid) => {
  let totalCells = GRID_SIZE * GRID_SIZE;
  let wallCount = 0;
  grid.forEach(row => {
    row.forEach(cell => {
      if (cell.type === CELL_TYPES.WALL) wallCount++;
    });
  });
  let density = wallCount / totalCells;
  return { totalCells, wallCount, density };
};

export const suggestAlgorithm = (density) => {
  if (density > 0.35) return "Recommend: A* for high obstacle density.";
  if (density > 0.15) return "Recommend: Dijkstra for moderate obstacles.";
  return "Recommend: BFS for open spaces.";
};

/**
 * Recursive Backtracking Maze Generation
 */
export const generateMaze = () => {
  const grid = createGrid();
  
  // Fill with walls
  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      grid[row][col].type = CELL_TYPES.WALL;
    }
  }

  const stack = [];
  const startRow = 1;
  const startCol = 1;
  grid[startRow][startCol].type = CELL_TYPES.EMPTY;
  stack.push([startRow, startCol]);

  while (stack.length > 0) {
    const [currentRow, currentCol] = stack[stack.length - 1];
    const neighbors = [];

    const directions = [
      [0, 2], [2, 0], [0, -2], [-2, 0]
    ];

    for (const [dr, dc] of directions) {
      const newRow = currentRow + dr;
      const newCol = currentCol + dc;
      if (
        newRow > 0 && newRow < GRID_SIZE - 1 &&
        newCol > 0 && newCol < GRID_SIZE - 1 &&
        grid[newRow][newCol].type === CELL_TYPES.WALL
      ) {
        neighbors.push([newRow, newCol, currentRow + dr/2, currentCol + dc/2]);
      }
    }

    if (neighbors.length > 0) {
      const [nextRow, nextCol, wallRow, wallCol] = neighbors[Math.floor(Math.random() * neighbors.length)];
      grid[nextRow][nextCol].type = CELL_TYPES.EMPTY;
      grid[wallRow][wallCol].type = CELL_TYPES.EMPTY;
      stack.push([nextRow, nextCol]);
    } else {
      stack.pop();
    }
  }

  return grid;
};