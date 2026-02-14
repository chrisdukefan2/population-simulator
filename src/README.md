# Population Simulator

An interactive web application for exploring population dynamics using logistic growth models.

![Population Simulator Screenshot](screenshot.png)

## Features

- 🎯 **Interactive Controls**: Adjust initial population, birth rate, death rate, carrying capacity, and simulation length
- 📊 **Real-time Visualization**: Line chart showing population changes over time
- 📈 **Statistics Dashboard**: Key metrics including peak population and total growth
- 🚀 **Quick Start Presets**: Explore pre-configured scenarios (Rapid Growth, Decline, Boom & Bust, Equilibrium)
- ✅ **Input Validation**: Safe parameter ranges prevent invalid simulations
- 🎨 **Clean UI**: Responsive design with sliders and numeric inputs

## Tech Stack

- **React** - UI framework
- **Vite** - Build tool and dev server
- **Recharts** - Data visualization library
- **CSS3** - Styling

## How to Run Locally

1. **Clone or download** this repository

2. **Install dependencies:**
```bash
   npm install
```

3. **Start the development server:**
```bash
   npm run dev
```

4. **Open in browser:**
   - Navigate to `http://localhost:5173/`
   - The app will auto-reload when you edit files

## Simulation Model

The simulator uses a **logistic growth model** with the following formula:
```
population(t+1) = population(t) × (1 + growth_rate × capacity_factor)
```

Where:
- `growth_rate = birth_rate - death_rate`
- `capacity_factor = 1 - (population / carrying_capacity)`

This creates an S-curve where growth slows as the population approaches the carrying capacity.

## Project Structure
```
population-sim/
├── src/
│   ├── App.jsx          # Main React component with UI
│   ├── App.css          # Styling
│   ├── simulation.js    # Population model logic
│   └── main.jsx         # React entry point
├── index.html           # HTML template
├── package.json         # Dependencies
└── README.md            # This file
```

## Future Improvements

- Add migration parameter (immigration/emigration)
- Support multiple populations (predator-prey dynamics)
- Export simulation data as CSV
- Historical comparison mode
- Stochastic variation (randomness)
- Age-structured populations

## License

MIT - Feel free to use and modify!

## Acknowledgments

Built as a weekend learning project to explore modern web development and population modeling.