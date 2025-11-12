import React, { useState } from "react";
import SpatialMapView from "./components/SpatialMapView";
import USPopulationMap from "./components/USPopulationMap";
import FeatureCard from "./components/FeatureCard";
import { SpatialDataProvider } from "./hooks/useSpatialData";
import "./styles.css";

export default function App() {
  const [selectedFeature, setSelectedFeature] = useState(null);

  return (
    <SpatialDataProvider>
      <div className="app">
        <header className="app-header">
          <h1>React Leaflet Spatial Maps</h1>
        </header>

        <main className="main">
          {/* Left side – both maps*/}
          <div className="map-area">
            <section style={{ marginBottom: "40px" }}>
              <h2>🗺️ Spatial Data Layers</h2>
              <p>Displays points, polygons, and multipolygons with clickable info.</p>
              <SpatialMapView onFeatureClick={setSelectedFeature} />
            </section>

            <section>
              <h2>📊 US Population Density Map</h2>
              <p>Choropleth map of US states showing population density per square mile.</p>
              <USPopulationMap onFeatureClick={setSelectedFeature} />
            </section>
          </div>

          {/* Right side – feature details */}
          <aside className="sidebar">
            <FeatureCard feature={selectedFeature} />
          </aside>
        </main>

        <footer className="footer">
          <small>Built with React + React-Leaflet | © 2025</small>
        </footer>
      </div>
    </SpatialDataProvider>
  );
}
