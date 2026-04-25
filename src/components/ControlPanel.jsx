import React from 'react';
import { ALGORITHMS, MODES } from '../utils/constants.js';

const ControlPanel = ({
  selectedAlgorithm,
  onAlgorithmChange,
  selectedAlgorithm2,
  onAlgorithm2Change,
  isCompareMode,
  onCompareModeToggle,
  onStartVisualization,
  onClearGrid,
  onResetPath,
  onGenerateMaze,
  speed,
  onSpeedChange,
  mode,
  onModeChange,
  isVisualizing,
  suggestion,
  stats,
  stats2
}) => {
  return (
    <aside className="control-panel">
      <div className="control-section">
        <label className="toggle-label">
          <input 
            type="checkbox" 
            checked={isCompareMode} 
            onChange={(e) => onCompareModeToggle(e.target.checked)}
            disabled={isVisualizing}
          />
          <span className="toggle-text">Comparison Mode</span>
        </label>
      </div>

      <div className="control-section">
        <label>{isCompareMode ? 'Primary Algorithm' : 'Algorithm'}</label>
        <select
          value={selectedAlgorithm}
          onChange={(e) => onAlgorithmChange(e.target.value)}
          disabled={isVisualizing}
          className="premium-select"
        >
          {Object.values(ALGORITHMS).map((alg) => (
            <option key={alg} value={alg}>{alg}</option>
          ))}
        </select>
      </div>

      {isCompareMode && (
        <div className="control-section alg2-section">
          <label>Secondary Algorithm</label>
          <select
            value={selectedAlgorithm2}
            onChange={(e) => onAlgorithm2Change(e.target.value)}
            disabled={isVisualizing}
            className="premium-select"
          >
            {Object.values(ALGORITHMS).map((alg) => (
              <option key={alg} value={alg}>{alg}</option>
            ))}
          </select>
        </div>
      )}

      {suggestion && !isVisualizing && !isCompareMode && (
        <div className="ai-suggestion">
          {suggestion}
        </div>
      )}

      <div className="control-section">
        <label>Interaction Mode</label>
        <div className="mode-buttons">
          <button
            className={`mode-btn ${mode === MODES.SET_START ? 'active' : ''}`}
            onClick={() => onModeChange(MODES.SET_START)}
            disabled={isVisualizing}
          >
            Start
          </button>
          <button
            className={`mode-btn ${mode === MODES.SET_GOAL ? 'active' : ''}`}
            onClick={() => onModeChange(MODES.SET_GOAL)}
            disabled={isVisualizing}
          >
            Goal
          </button>
          <button
            className={`mode-btn ${mode === MODES.DRAW_WALLS ? 'active' : ''}`}
            onClick={() => onModeChange(MODES.DRAW_WALLS)}
            disabled={isVisualizing}
          >
            Wall
          </button>
        </div>
      </div>

      <div className="control-section">
        <div className="speed-display">
          <label>Step Delay</label>
          <span className="speed-value">{speed}ms</span>
        </div>
        <input
          type="range"
          min="5"
          max="300"
          step="5"
          value={speed}
          onChange={(e) => onSpeedChange(parseInt(e.target.value))}
          disabled={isVisualizing}
          className="premium-slider"
        />
      </div>

      <div className="action-buttons">
        <button
          className="btn btn-primary"
          onClick={onStartVisualization}
          disabled={isVisualizing}
        >
          {isVisualizing ? (
            <><span className="spinner"></span> Visualizing</>
          ) : (
            'Visualize Search'
          )}
        </button>
        <button
          className="btn btn-secondary"
          onClick={onResetPath}
          disabled={isVisualizing}
        >
          Reset Path
        </button>
        <button
          className="btn btn-danger"
          onClick={onClearGrid}
          disabled={isVisualizing}
        >
          Clear Grid
        </button>
        <button
          className="btn btn-secondary"
          onClick={onGenerateMaze}
          disabled={isVisualizing}
          style={{ gridColumn: 'span 2' }}
        >
          Generate Maze
        </button>
      </div>

      <div className="stats-container">
        {stats && (
          <div className="stats-group">
            <span className="stats-group-label">{isCompareMode ? selectedAlgorithm : 'Results'}</span>
            <div className="stats-grid">
              <div className="stat-card alg1">
                <span className="stat-value">{stats.nodesVisited}</span>
                <span className="stat-label">Visited</span>
              </div>
              <div className="stat-card alg1">
                <span className="stat-value">{stats.pathLength}</span>
                <span className="stat-label">Path</span>
              </div>
            </div>
          </div>
        )}
        
        {isCompareMode && stats2 && (
          <div className="stats-group">
            <span className="stats-group-label">{selectedAlgorithm2}</span>
            <div className="stats-grid">
              <div className="stat-card alg2">
                <span className="stat-value">{stats2.nodesVisited}</span>
                <span className="stat-label">Visited</span>
              </div>
              <div className="stat-card alg2">
                <span className="stat-value">{stats2.pathLength}</span>
                <span className="stat-label">Path</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};

export default ControlPanel;