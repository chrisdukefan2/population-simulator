import { useState } from 'react';
import { runSimulation } from './simulation';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './App.css';

// Parameter constraints - single source of truth
const PARAMS = {
  initialPop: { min: 100, max: 10000, step: 100, default: 1000 },
  birthRate: { min: 0, max: 0.5, step: 0.01, default: 0.10 },
  deathRate: { min: 0, max: 0.5, step: 0.01, default: 0.05 },
  years: { min: 10, max: 200, step: 10, default: 50 },
  carryingCapacity: { min: 1000, max: 20000, step: 500, default: 5000 }
};

// Preset scenarios for quick exploration
const PRESETS = {
  'rapid-growth': {
    name: 'Rapid Growth',
    initialPop: 500,
    birthRate: 0.20,
    deathRate: 0.05,
    years: 100,
    carryingCapacity: 8000
  },
  'decline': {
    name: 'Population Decline',
    initialPop: 3000,
    birthRate: 0.03,
    deathRate: 0.08,
    years: 100,
    carryingCapacity: 5000
  },
  'boom-bust': {
    name: 'Boom & Bust',
    initialPop: 1000,
    birthRate: 0.25,
    deathRate: 0.03,
    years: 50,
    carryingCapacity: 4000
  },
  'equilibrium': {
    name: 'Near Equilibrium',
    initialPop: 2000,
    birthRate: 0.06,
    deathRate: 0.06,
    years: 100,
    carryingCapacity: 5000
  }
};

function App() {
  /* 
   * State Management
   * Each parameter is controlled by both a slider and number input.
   * They share the same state variable, so changes to either update both.
   */
  
  // Simulation parameters (user can adjust these)
  const [initialPop, setInitialPop] = useState(PARAMS.initialPop.default);
  const [birthRate, setBirthRate] = useState(PARAMS.birthRate.default);
  const [deathRate, setDeathRate] = useState(PARAMS.deathRate.default);
  const [years, setYears] = useState(PARAMS.years.default);
  const [carryingCapacity, setCarryingCapacity] = useState(PARAMS.carryingCapacity.default);

  // Clamp value between min and max
  const clamp = (value, min, max) => {
    return Math.min(Math.max(value, min), max);
  };

  // Simulation results
  const [results, setResults] = useState([]);

  // Calculate statistics from results
  const getStats = () => {
    if (results.length === 0) return null;
    
    const finalPop = results[results.length - 1].population;
    const peakPop = Math.max(...results.map(r => r.population));
    const growthRate = ((finalPop - initialPop) / initialPop * 100).toFixed(1);
    
    return { finalPop, peakPop, growthRate };
  };

  const stats = getStats();
  // Run simulation with current parameters
  const handleRunSimulation = () => {
    const data = runSimulation(initialPop, birthRate, deathRate, years, carryingCapacity);
    setResults(data);
  };

  // Reset all parameters to defaults
  const handleReset = () => {
    setInitialPop(PARAMS.initialPop.default);
    setBirthRate(PARAMS.birthRate.default);
    setDeathRate(PARAMS.deathRate.default);
    setYears(PARAMS.years.default);
    setCarryingCapacity(PARAMS.carryingCapacity.default);
    setResults([]); // Clear results too
  };

  // Load a preset scenario
  const loadPreset = (presetKey) => {
    const preset = PRESETS[presetKey];
    setInitialPop(preset.initialPop);
    setBirthRate(preset.birthRate);
    setDeathRate(preset.deathRate);
    setYears(preset.years);
    setCarryingCapacity(preset.carryingCapacity);
    setResults([]); // Clear old results
  };

  return (
    <div className="App">
      <h1>Population Simulator</h1>
      
      <div className="controls">
        <h2>Parameters</h2>

        <div className="presets">
          <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '0.5rem' }}>
            Quick Start:
          </p>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {Object.keys(PRESETS).map(key => (
              <button 
                key={key}
                onClick={() => loadPreset(key)}
                className="preset-button"
              >
                {PRESETS[key].name}
              </button>
            ))}
          </div>
        </div>
        
        <div className="control-group">
          <label>Initial Population</label>
          <div className="input-row">
            <input 
              type="number" 
              min={PARAMS.initialPop.min} 
              max={PARAMS.initialPop.max} 
              step={PARAMS.initialPop.step}
              value={initialPop}
              onChange={(e) => setInitialPop(Number(e.target.value))}
              onBlur={(e) => setInitialPop(clamp(Number(e.target.value) || PARAMS.initialPop.default, PARAMS.initialPop.min, PARAMS.initialPop.max))}
              className="number-input"
            />
            <input 
              type="range" 
              min={PARAMS.initialPop.min} 
              max={PARAMS.initialPop.max} 
              step={PARAMS.initialPop.step}
              value={initialPop}
              onChange={(e) => setInitialPop(Number(e.target.value))}
              className="range-input"
            />
          </div>
        </div>

        <div className="control-group">
          <label>Birth Rate: {(birthRate * 100).toFixed(1)}%</label>
          <div className="input-row">
            <input 
              type="number" 
              min={PARAMS.birthRate.min} 
              max={PARAMS.birthRate.max} 
              step={PARAMS.birthRate.step}
              value={birthRate}
              onChange={(e) => setBirthRate(Number(e.target.value))}
              onBlur={(e) => setBirthRate(clamp(Number(e.target.value) || PARAMS.birthRate.default, PARAMS.birthRate.min, PARAMS.birthRate.max))}
              className="number-input"
            />
            <input 
              type="range" 
              min={PARAMS.birthRate.min} 
              max={PARAMS.birthRate.max} 
              step={PARAMS.birthRate.step}
              value={birthRate}
              onChange={(e) => setBirthRate(Number(e.target.value))}
              className="range-input"
            />
          </div>
        </div>

        <div className="control-group">
          <label>Death Rate: {(deathRate * 100).toFixed(1)}%</label>
          <div className="input-row">
            <input 
              type="number" 
              min={PARAMS.deathRate.min} 
              max={PARAMS.deathRate.max} 
              step={PARAMS.deathRate.step}
              value={deathRate}
              onChange={(e) => setDeathRate(Number(e.target.value))}
              onBlur={(e) => setDeathRate(clamp(Number(e.target.value) || PARAMS.deathRate.default, PARAMS.deathRate.min, PARAMS.deathRate.max))}
              className="number-input"
            />
            <input 
              type="range" 
              min={PARAMS.deathRate.min} 
              max={PARAMS.deathRate.max} 
              step={PARAMS.deathRate.step}
              value={deathRate}
              onChange={(e) => setDeathRate(Number(e.target.value))}
              className="range-input"
            />
          </div>
        </div>

        <div className="control-group">
          <label>Years to Simulate</label>
          <div className="input-row">
            <input 
              type="number" 
              min={PARAMS.years.min} 
              max={PARAMS.years.max} 
              step={PARAMS.years.step}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              onBlur={(e) => setYears(clamp(Number(e.target.value) || PARAMS.years.default, PARAMS.years.min, PARAMS.years.max))}
              className="number-input"
            />
            <input 
              type="range" 
              min={PARAMS.years.min} 
              max={PARAMS.years.max} 
              step={PARAMS.years.step}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="range-input"
            />
          </div>
        </div>

        <div className="control-group">
          <label>Carrying Capacity</label>
          <div className="input-row">
            <input 
              type="number" 
              min={PARAMS.carryingCapacity.min} 
              max={PARAMS.carryingCapacity.max} 
              step={PARAMS.carryingCapacity.step}
              value={carryingCapacity}
              onChange={(e) => setCarryingCapacity(Number(e.target.value))}
              onBlur={(e) => setCarryingCapacity(clamp(Number(e.target.value) || PARAMS.carryingCapacity.default, PARAMS.carryingCapacity.min, PARAMS.carryingCapacity.max))}
              className="number-input"
            />
            <input 
              type="range" 
              min={PARAMS.carryingCapacity.min} 
              max={PARAMS.carryingCapacity.max} 
              step={PARAMS.carryingCapacity.step}
              value={carryingCapacity}
              onChange={(e) => setCarryingCapacity(Number(e.target.value))}
              className="range-input"
            />
          </div>
        </div>

        <button onClick={handleRunSimulation}>
          Run Simulation
        </button>
      </div>

      <div style={{ display: 'flex', gap: '1rem' }}>
          <button onClick={handleReset} className="reset-button">
            Reset to Defaults
          </button>
        </div>

      {results.length > 0 && (
        <div className="results">
          <h2>Population Over Time</h2>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={results}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="year" 
                label={{ value: 'Year', position: 'insideBottom', offset: -5 }}
              />
              <YAxis 
                label={{ value: 'Population', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="population" 
                stroke="#4CAF50" 
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
          
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-label">Starting Population</div>
              <div className="stat-value">{initialPop.toLocaleString()}</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Final Population</div>
              <div className="stat-value">{stats.finalPop.toLocaleString()}</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Peak Population</div>
              <div className="stat-value">{stats.peakPop.toLocaleString()}</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Total Growth</div>
              <div className="stat-value">{stats.growthRate}%</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;