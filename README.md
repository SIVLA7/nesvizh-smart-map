# NESVIZH PULSE — Smart Tourism & City Telemetry Platform

* **Live Prototype:** [sivla7.github.io/nesvizh-smart-map](https://sivla7.github.io/nesvizh-smart-map/)
* **Full Product Case Study:** [vladsivenkov.com/project-nesvizh.html](https://vladsivenkov.com/project-nesvizh.html)
* **Author & Product Lead:** Vladislav Sivenkov



## Overview
**NESVIZH PULSE** is an interactive dual-purpose product prototype combining a **B2C AI Tourist Guide** and a **B2B Municipal Telemetry Dashboard** for the historic city of Nesvizh (UNESCO World Heritage site).

The goal of the project was to demonstrate rapid end-to-end product prototyping—from user flow and crowd-balancing logic to a modular, zero-dependency web application.

## Key Features
- **Interactive City Map & Crowd Heatmap:** Custom vector map with pan/zoom, category filters, animated route lines, and a real-time **Time-of-Day Crowd Simulator (10:00–20:00)** with AI tips.
- **Built-in AI Audio Guide:** Browser-native speech synthesis delivering instant audio stories for cultural landmarks.
- **AI Smart Route Builder:** Generates walking itineraries based on available time, pace, and smart constraints (*Avoid Peak Crowds <65%*, *Include Gastro Stop*, *Step-Free Route*). Includes drag/reorder controls (`↑ / ↓`), live distance recalculation, and 1-click itinerary export.
- **City & Tourism Telemetry (B2B):** Multi-period analytics (*Today / 7D / 30D*), interactive visitor flow charts, real-time IoT sensor load bars across 6 city zones, and **CSV report export**.
- **Instant Bilingual Support (`EN / RU`):** Full localization across UI, map pins, routes, and analytics.

## Modular Architecture
```text
nesvizh-smart-map/
├── index.html          # Semantic layout & view containers
├── style.css           # Dark UI design system (#090A0F + #FFD600)
└── js/
    ├── data.js         # Geolocation dataset & centralized app state
    ├── map.js          # SVG map engine, pan/zoom, heatmaps & Web Speech API
    ├── planner.js      # Route optimization logic & timeline controls
    ├── analytics.js    # Telemetry charts, sensor bars & CSV generator
    ├── main.js         # Tab navigation & event bindings
    └── i18n.js         # EN/RU localization dictionary
```

## Tech Stack
HTML5 • CSS3 (Grid / Custom Properties) • Vanilla JavaScript (ES6+ Modular) • Web Speech API • SVG Graphics
