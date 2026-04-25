import { getNeighbors, getShortestPath, manhattanDistance } from '../utils/helpers.js';

export const astar = (grid, startNode, finishNode) => {
  const visitedNodesInOrder = [];
  const openSet = [];
  const closedSet = new Set();

  // Initialize
  startNode.g = 0;
  startNode.h = manhattanDistance(startNode, finishNode);
  startNode.f = startNode.h;
  openSet.push(startNode);

  while (openSet.length > 0) {
    // Find node with lowest f
    openSet.sort((a, b) => a.f - b.f);
    const currentNode = openSet.shift();

    if (currentNode === finishNode) {
      return { visitedNodesInOrder, shortestPath: getShortestPath(finishNode) };
    }

    closedSet.add(`${currentNode.row}-${currentNode.col}`);
    visitedNodesInOrder.push(currentNode);

    const neighbors = getNeighbors(grid, currentNode);
    for (const neighbor of neighbors) {
      const neighborKey = `${neighbor.row}-${neighbor.col}`;
      if (closedSet.has(neighborKey)) continue;

      const tentativeG = currentNode.g + 1; // uniform cost

      if (!openSet.includes(neighbor)) {
        openSet.push(neighbor);
      } else if (tentativeG >= (neighbor.g === undefined ? Infinity : neighbor.g)) {
        continue;
      }

      neighbor.previousNode = currentNode;
      neighbor.g = tentativeG;
      neighbor.h = manhattanDistance(neighbor, finishNode);
      neighbor.f = neighbor.g + neighbor.h;
    }
  }

  return { visitedNodesInOrder, shortestPath: [] };
};