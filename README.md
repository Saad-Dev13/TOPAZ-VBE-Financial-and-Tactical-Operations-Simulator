# TOPAZ-VBE: Financial and Tactical Operations Simulator

## Overview

TOPAZ-VBE (Virtual Business Environment) is a high-fidelity, deterministic Mimic Financial and Tactical Operations Simulator engineered for academic and professional training in management sciences. It provides a granular, multi-dimensional simulation of a manufacturing enterprise, integrating real-time logistics, human resource management, dynamic market demand modeling, and full-cycle double-entry bookkeeping within a synchronized digital twin environment.

This project is part of a Project Assignment in the Management Sciences Department of COMSATS University Islamabad.

---

## Project Attribution

Created by: Mohammad Saad Iqbal

Academic Context:
This project was developed as a formal assignment for:
*   Teacher: Adil Paracha
*   Course:  Strategic Management Control
*   Course Code: [Course Code Placeholder]
*   Institution: COMSATS University Islamabad, Management Sciences Department

---

## Key Features

### Complex Business Engine
A robust, tick-based simulation that calculates daily operations including:
*   Production and Assembly: Manage worker efficiency, machine maintenance, and raw material throughput.
*   Regional Logistics: Strategic "Make and Deliver" decisions across Export, North, South, and West territories.
*   Dynamic Market Demand: Sales are influenced by regional pricing, marketing spend, sales force motivation, and brand sentiment.

### Smart Decision Systems
*   5 Strategic Presets: Instantly deploy Aggressive, Defensive, Premium, Volume, or Lean strategies.
*   Smart Inventory Refill: A hysteresis-based auto-procurement system that maintains Raw Materials between 20% and 60% capacity automatically.
*   Smart Consultant: An AI-driven advisor that analyzes quarterly performance and provides prioritized strategic suggestions.

### Comprehensive Reporting
*   Interactive General Ledger: Real-time double-entry bookkeeping for every transaction, exportable to high-contrast PDF.
*   Financial Statements: Detailed Income Statements (P and L) and Balance Sheets updating in real-time.
*   Narrative Analytics: Visual performance history tracking brand sentiment and market share through integrated charting.
*   Live News Ticker: A granular event feed covering regional stockouts, market trends, and HR activities.

---

## Technology Stack

*   Framework: React.js
*   Build Tool: Vite
*   Styling: Vanilla CSS and Tailwind CSS v4 (Custom Win95 Design System)
*   State Management: Zustand with Persistence
*   Icons: Lucide React
*   Charts: Recharts

---

## Detailed Setup Instructions

### Prerequisites
*   Node.js (Version 18.0.0 or higher is recommended)
*   npm (Version 9.0.0 or higher)

### Installation Steps

1.  Clone the repository to your local machine:
    ```bash
    git clone https://github.com/Saad-Dev13/TOPAZ-VBE-Financial-and-Tactical-Operations-Simulator.git
    ```

2.  Navigate into the project directory:
    ```bash
    cd TOPAZ-VBE-Financial-and-Tactical-Operations-Simulator
    ```

3.  Install all required dependencies:
    ```bash
    npm install
    ```
    *Note: This will install React, Tailwind v4, Lucide, and the Recharts libraries.*

4.  Start the development server:
    ```bash
    npm run dev
    ```

5.  Access the application:
    Open your web browser and navigate to `http://localhost:5173`. (Note: If port 5173 is occupied, Vite will assign a different port—check your terminal output for the correct URL).

---

## Troubleshooting and Known Issues

### 1. Persistent State Corruption
The application uses browser `localStorage` to persist your simulation data. If you have run an older version of the project, or if the simulation state becomes inconsistent, you may experience a "white screen" or TypeError.
*   **Solution**: Navigate to the "Setup" page and click the "RESET ALL DATA" button. This will clear the cache and restore factory settings.

### 2. Tailwind CSS v4 / Vite 500 Error
This project utilizes Tailwind CSS v4 with the `@tailwindcss/vite` plugin.
*   **Issue**: You might encounter a "500 Internal Server Error" in the browser console during development, often citing `Cannot apply unknown utility class`.
*   **Cause**: Tailwind v4 is strict about custom utilities used with `@apply`. Custom classes like `win95-outset` must be defined using the `@utility` directive rather than standard CSS classes to be recognized by the compiler.
*   **Fix**: Ensure all custom utilities in `src/index.css` are defined using `@utility`. This has been addressed in the current version.

### 3. Chart Rendering
The Analytics page requires at least 2 days of simulation data to draw lines on the graph.
*   **Issue**: "Awaiting Data" message or empty graph.
*   **Fix**: Click the "Play" button on the dashboard and let the simulation run for at least 48 hours (simulated time) before checking the analytics.

### 4. Browser Compatibility
While the UI is designed to look like Windows 95, it relies on modern CSS Grid and Flexbox.
*   **Recommendation**: Use a modern version of Chrome, Edge, or Firefox. Internet Explorer is not supported.

---

## Modernized Version

Looking for a modernized aesthetic and an even smarter AI-driven simulation engine? 
Check out our Modern TOPAZ-vbe edition here:
[Modernized Version Link Placeholder]

---

## License

Distributed under the MIT License. See `LICENSE` for more information.

---
Created by Mohammad Saad Iqbal
COMSATS University Islamabad
