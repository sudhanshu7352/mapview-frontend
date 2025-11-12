// src/components/MapView.js
import React, { useEffect, useRef, useState } from "react";
import { MapContainer, TileLayer, GeoJSON, useMap, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import usStates from "../data/us-states.json"; // make sure this exists and has properties.density

// helper: color scale for density
const getColor = (d) => {
  return d > 1000 ? "#800026" :
         d > 500  ? "#BD0026" :
         d > 200  ? "#E31A1C" :
         d > 100  ? "#FC4E2A" :
         d > 50   ? "#FD8D3C" :
         d > 20   ? "#FEB24C" :
         d > 10   ? "#FED976" :
                    "#FFEDA0";
};

const stateStyle = (feature) => ({
  fillColor: getColor(feature?.properties?.density ?? 0),
  weight: 2,
  opacity: 1,
  color: "white",
  dashArray: "3",
  fillOpacity: 0.7,
});

// Legend component (adds control to map)
function Legend({ getColorFn }) {
  const map = useMap();
  useEffect(() => {
    const legend = L.control({ position: "bottomright" });
    legend.onAdd = function () {
      const div = L.DomUtil.create("div", "info legend");
      const grades = [0, 10, 20, 50, 100, 200, 500, 1000];
      let html = "<div style='font-weight:bold; margin-bottom:6px;'>Density</div>";
      for (let i = 0; i < grades.length; i++) {
        const from = grades[i];
        const to = grades[i + 1];
        html +=
          `<i style="display:inline-block;width:18px;height:12px;margin-right:6px;background:${getColorFn(from + 1)}"></i>` +
          `${from}${to ? '&ndash;' + to : '+'}<br/>`;
      }
      div.innerHTML = html;
      div.style.padding = "6px 8px";
      div.style.background = "rgba(255,255,255,0.9)";
      div.style.borderRadius = "4px";
      div.style.boxShadow = "0 2px 6px rgba(0,0,0,0.15)";
      return div;
    };
    legend.addTo(map);
    return () => map.removeControl(legend);
  }, [map, getColorFn]);

  return null;
}

// Optional map click handler to show coords & forward to card
function MapClickHandler({ onMapClick }) {
  useMapEvents({
    click(e) {
      onMapClick({
        type: "map-click",
        coords: e.latlng,
        message: `Map clicked at ${e.latlng.lat.toFixed(4)}, ${e.latlng.lng.toFixed(4)}`
      });
    }
  });
  return null;
}

export default function MapView({ onFeatureClick }) {
  const geojsonRef = useRef(null); // <--- must be defined
  const [mapMessage, setMapMessage] = useState(null);

  // make sure onFeatureClick is a function (guard)
  const notifyFeature = (payload) => {
    if (typeof onFeatureClick === "function") onFeatureClick(payload);
  };

  // onEachFeature handler for choropleth
  const onEachState = (feature, layer) => {
    const name = feature?.properties?.name || "Unknown";
    const density = feature?.properties?.density ?? "N/A";

    // build popup HTML (simple)
    const popupHTML = `
      <div style="font-family: sans-serif; font-size:13px;">
        <strong>US population density</strong><br/>
        <strong>${name}</strong><br/>
        ${density} people per square mile
      </div>
    `;
    layer.bindPopup(popupHTML, { maxWidth: 240 });

    // interactivity: hover & click
    layer.on({
      mouseover: (e) => {
        const target = e.target;
        target.setStyle({
          weight: 3,
          color: "#666",
          dashArray: "",
          fillOpacity: 0.85
        });
        // bring to front for visibility (safe check)
        if (!L.Browser.ie && !L.Browser.opera && !L.Browser.edge) {
          layer.bringToFront();
        }
      },
      mouseout: (e) => {
        // reset style using the geojson layer reference if available
        if (geojsonRef.current && typeof geojsonRef.current.resetStyle === "function") {
          geojsonRef.current.resetStyle(e.target);
        } else {
          // fallback: set base style
          e.target.setStyle(stateStyle(feature));
        }
      },
      click: (e) => {
        // open popup at clicked point
        layer.openPopup(e.latlng);
        // notify parent App to update card
        notifyFeature({
          type: "Polygon",
          properties: feature.properties,
          geometry: feature.geometry
        });
      }
    });
  };

  // optional: map click handler that also updates card
  const handleMapClick = (info) => {
    setMapMessage(info);
    notifyFeature(info); // forward to card
  };

  // center US
  const center = [37.8, -96];

  return (
    <div className="map-wrapper" style={{ position: "relative" }}>
      <MapContainer center={center} zoom={4} style={{ height: 620, width: "100%" }}>
        <MapClickHandler onMapClick={handleMapClick} />

        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* GeoJSON choropleth */}
        <GeoJSON
          data={usStates}
          style={stateStyle}
          onEachFeature={onEachState}
          ref={geojsonRef} // <--- attach ref so we can call resetStyle
        />

        <Legend getColorFn={getColor} />
      </MapContainer>

      <div style={{ marginTop: 8, fontSize: 13, color: "#333" }}>
        {mapMessage ? (
          <div><strong>{mapMessage.message}</strong></div>
        ) : (
          <div>Click a state to see population density in a popup and the detail card.</div>
        )}
      </div>
    </div>
  );
}
