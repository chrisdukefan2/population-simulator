// simulation.js - Population simulation logic

/**
 * Runs a population simulation with logistic growth
 * 
 * Logistic growth models how populations grow rapidly when small,
 * then slow down as they approach environmental limits (carrying capacity).
 * 
 * @param {number} initialPop - Starting population
 * @param {number} birthRate - Births per individual per year (0.1 = 10%)
 * @param {number} deathRate - Deaths per individual per year (0.05 = 5%)
 * @param {number} years - How many years to simulate
 * @param {number} carryingCapacity - Maximum sustainable population
 * @returns {Array} - Array of {year, population} objects for charting
 */
export function runSimulation(initialPop, birthRate, deathRate, years, carryingCapacity) {
  const results = [];
  let population = initialPop;

  for (let year = 0; year <= years; year++) {
    // Record current state
    results.push({ year, population: Math.round(population) });

    // Calculate base growth rate (positive = growth, negative = decline)
    const growthRate = birthRate - deathRate;
    
    // Logistic growth: reduce growth as we approach carrying capacity
    // When population is small, capacityFactor ≈ 1 (full growth)
    // When population is near capacity, capacityFactor ≈ 0 (no growth)
    const capacityFactor = 1 - (population / carryingCapacity);
    const adjustedGrowth = growthRate * capacityFactor;
    
    // Apply growth to get next year's population
    population = population * (1 + adjustedGrowth);

    // Safety bounds
    if (population < 0) population = 0;
    if (population > carryingCapacity * 1.1) population = carryingCapacity * 1.1;
  }

  return results;
}