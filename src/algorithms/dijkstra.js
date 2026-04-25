import { getNeighbors, getShortestPath } from '../utils/helpers.js';

export const dijkstra = (grid, startNode, finishNode) => {
  const visitedNodesInOrder = [];
  const unvisitedNodes = [];

  // Initialize distances
  for (const row of grid) {
    for (const node of row) {
      node.distance = node === startNode ? 0 : Infinity;
      unvisitedNodes.push(node);
    }
  }

  while (unvisitedNodes.length > 0) {
    // Sort unvisited nodes by distance
    unvisitedNodes.sort((a, b) => a.distance - b.distance);
    const closestNode = unvisitedNodes.shift();

    if (closestNode.distance === Infinity) break;

    closestNode.isVisited = true;
    visitedNodesInOrder.push(closestNode);

    if (closestNode === finishNode) {
      return { visitedNodesInOrder, shortestPath: getShortestPath(finishNode) };
    }

    const neighbors = getNeighbors(grid, closestNode);
    for (const neighbor of neighbors) {
      if (!neighbor.isVisited) {
        const newDistance = closestNode.distance + 1; // assuming uniform cost
        if (newDistance < neighbor.distance) {
          neighbor.distance = newDistance;
          neighbor.previousNode = closestNode;
        }
      }
    }
  }

  return { visitedNodesInOrder, shortestPath: [] };
};