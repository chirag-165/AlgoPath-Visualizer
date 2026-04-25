import { getNeighbors, getShortestPath } from '../utils/helpers.js';

export const dfs = (grid, startNode, finishNode) => {
  const visitedNodesInOrder = [];
  const stack = [];
  startNode.isVisited = true;
  stack.push(startNode);

  while (stack.length > 0) {
    const currentNode = stack.pop();
    visitedNodesInOrder.push(currentNode);

    if (currentNode === finishNode) {
      return { visitedNodesInOrder, shortestPath: getShortestPath(finishNode) };
    }

    const neighbors = getNeighbors(grid, currentNode);
    for (const neighbor of neighbors) {
      if (!neighbor.isVisited) {
        neighbor.isVisited = true;
        neighbor.previousNode = currentNode;
        stack.push(neighbor);
      }
    }
  }

  return { visitedNodesInOrder, shortestPath: [] };
};