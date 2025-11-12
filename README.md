# 🗺️ React Leaflet Spatial Mapping Demo

This project demonstrates how to visualize **spatial data** and **geographical analytics** using **React.js** and **React-Leaflet**.  
It includes two interactive maps:

1. **Spatial Layers Map** — renders multiple GeoJSON layers:
   - **Point layer** (markers)
   - **Polygon layer**
   - **MultiPolygon layer**
   - Click events show feature information in a detail card.

2. **US Population Density Map (Choropleth)** —  
   Displays US states colored by population density. Clicking on a state shows its density in a popup and detail card.

---

## 🧰 Tech Stack

- **React.js** – Frontend UI framework  
- **React-Leaflet** – Map rendering library for React  
- **Leaflet.js** – Open-source JavaScript mapping SDK  
- **GeoJSON** – Format for spatial data  
- **CSS** – Styling and responsive layout  

---

## 📂 Project Structure

  src/
    ├─ components/
    │ ├─ SpatialMapView.js # Renders Point, Polygon, and MultiPolygon layers
    │ ├─ USPopulationMap.js # Choropleth map of US population density
    │ ├─ FeatureCard.js # Displays clicked feature info
    │
    ├─ hooks/
    │ └─ useSpatialData.js # Provides mock GeoJSON data via Context
    │
    ├─ data/
    │ ├─ points.json # Sample Point data
    │ ├─ polygon.json # Sample Polygon data
    │ ├─ multipolygon.json # Sample MultiPolygon data
    │ └─ us-states.json # US states GeoJSON with population density
    │
    ├─ App.js # Combines both maps and info card
    ├─ styles.css # Layout and component styling
    └─ index.js # React entry point


### 1️⃣ Clone the repository
  ```bash
  git clone https://github.com/yourusername/react-leaflet-spatial-demo.git
  cd react-leaflet-spatial-demo
  
  
  npm install
  
  npm start
  ```

Then open your browser at http://localhost:3000

## Map Features
  ### 🗺️ Spatial Data Map

  - Displays multiple GeoJSON layers:
  
  - Points (markers)
  
  - Polygons
  
  - MultiPolygons
  
  - Click on any feature to view its details (name, description, geometry).
  
  - Supports toggling visibility of layers.

 ### 📊 US Population Density Map

  - Colors each US state based on population density.
  
  - Hover to highlight, click to see a popup with state name and density.
  
  - Includes a bottom-right legend showing color scale.

 ## Demo Preview (Screenshots)

   <img width="1914" height="975" alt="image" src="https://github.com/user-attachments/assets/d0d6c0fe-cbb1-4fb2-843e-a5b8cab054e5" />
   <img width="1900" height="980" alt="image" src="https://github.com/user-attachments/assets/31c9c5a3-6948-4b7a-88e0-b0c1acaed2d4" />

