import React from 'react';
import { CELL_TYPES } from '../utils/constants.js';

const Cell = React.memo(({ cell, onClick, onMouseEnter, onMouseDown }) => {
  const { row, col, type } = cell;

  const getExtraClass = () => {
    switch (type) {
      case CELL_TYPES.START:
        return 'cell-start';
      case CELL_TYPES.GOAL:
        return 'cell-goal';
      case CELL_TYPES.WALL:
        return 'cell-wall';
      case CELL_TYPES.VISITED:
        return 'cell-visited';
      case CELL_TYPES.PATH:
        return 'cell-path';
      default:
        return '';
    }
  };

  return (
    <div
      id={`node-${row}-${col}`}
      className={`cell ${getExtraClass()}`}
      onClick={() => onClick(cell)}
      onMouseEnter={() => onMouseEnter(cell)}
      onMouseDown={() => onMouseDown(cell)}
    />
  );
});

Cell.displayName = 'Cell';

export default Cell;