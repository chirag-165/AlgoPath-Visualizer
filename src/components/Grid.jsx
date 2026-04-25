import React from 'react';
import Cell from './Cell.jsx';
import { GRID_SIZE } from '../utils/constants.js';

const Grid = ({ grid, onCellClick, onCellMouseEnter, onCellMouseDown }) => {
  return (
    <div
      className="grid"
      style={{
        gridTemplateColumns: `repeat(${GRID_SIZE}, 25px)`,
        gridTemplateRows: `repeat(${GRID_SIZE}, 25px)`
      }}
    >
      {grid.map((row, rowIndex) =>
        row.map((cell, colIndex) => (
          <Cell
            key={`${rowIndex}-${colIndex}`}
            cell={cell}
            onClick={onCellClick}
            onMouseEnter={onCellMouseEnter}
            onMouseDown={onCellMouseDown}
          />
        ))
      )}
    </div>
  );
};

export default Grid;