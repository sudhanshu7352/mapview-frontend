import React, { useEffect, useState, useRef } from "react";
import { MapContainer, TileLayer, GeoJSON, Marker, Popup, useMapEvents, LayerGroup } from "react-leaflet";
import L from "leaflet";
import { useSpatialData } from "../hooks/useSpatialData";

// Fix default icon paths for CRA / bundlers
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: new URL("leaflet/dist/images/marker-icon-2x.png", import.meta.url).href,
  iconUrl: new URL("leaflet/dist/images/marker-icon.png", import.meta.url).href,
  shadowUrl: new URL("leaflet/dist/images/marker-shadow.png", import.meta.url).href,
});

function MapClickHandler({ onMapClick }) {
  useMapEvents({
    click(e) {
      onMapClick({
        type: "map-click",
        coords: e.latlng,
        message: `Map clicked at ${e.latlng.lat.toFixed(6)}, ${e.latlng.lng.toFixed(6)}`
      });
    },
    load() {
      // map loaded - could do things here
    }
  });
  return null;
}

export default function MapView({ onFeatureClick }) {
  const { getPoints, getPolygons, getMultiPolygons } = useSpatialData();
  const [points, setPoints] = useState(null);
  const [polygons, setPolygons] = useState(null);
  const [multiPolygons, setMultiPolygons] = useState(null);
  const [visibleLayers, setVisibleLayers] = useState({
    points: true,
    polygons: true,
    multipolygons: true,
  });

  const [mapMessage, setMapMessage] = useState(null);
  const mapRef = useRef();

  useEffect(() => {
    // load mock data (simulates fetch)
    (async () => {
      const p = await getPoints();
      const poly = await getPolygons();
      const mpoly = await getMultiPolygons();
      setPoints(p);
      setPolygons(poly);
      setMultiPolygons(mpoly);
    })();
  }, [getPoints, getPolygons, getMultiPolygons]);

  const onEachFeature = (feature, layer) => {
    const props = feature.properties || {};
    const geometryType = feature.geometry?.type || "Unknown";

    // name & description (fallbacks included)
    const name = props.name || props.title || "Unnamed feature";
    const desc = props.description || props.info || "No description available";

    // create popup HTML
    const popupHTML = `
        <div style="font-family: sans-serif; font-size: 13px;">
        <strong>${name}</strong><br/>
        <span>${desc}</span>
        </div>
    `;

    // bind popup
    layer.bindPopup(popupHTML);

    // handle click
    layer.on("click", (e) => {
        // open popup at clicked location
        layer.openPopup(e.latlng);

        // also notify React card
        onFeatureClick({
        type: geometryType,
        properties: props,
        geometry: feature.geometry,
        });
    });
    };


  const stylePolygon = (feature) => ({
    color: "#2E86AB",
    weight: 2,
    fillOpacity: 0.2,
  });

  const styleMultiPolygon = (feature) => ({
    color: "#AD2B2B",
    weight: 2,
    fillOpacity: 0.15,
    dashArray: "4 4",
  });

  const toggle = (key) => setVisibleLayers(v => ({ ...v, [key]: !v[key] }));

  return (
    <div className="map-container">
      <div className="layer-controls">
        <label><input type="checkbox" checked={visibleLayers.points} onChange={() => toggle("points")} /> Points</label>
        <label><input type="checkbox" checked={visibleLayers.polygons} onChange={() => toggle("polygons")} /> Polygons</label>
        <label><input type="checkbox" checked={visibleLayers.multipolygons} onChange={() => toggle("multipolygons")} /> MultiPolygons</label>
      </div>

      <MapContainer
        center={[20.5937, 78.9629]} // India center as default
        zoom={5}
        style={{ height: "600px", width: "100%" }}
        whenCreated={(mapInstance) => { mapRef.current = mapInstance; }}
      >
        <MapClickHandler onMapClick={(info) => { setMapMessage(info); onFeatureClick(info); }} />

        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Points: we render as GeoJSON so popups/tooltips come from properties */}
        {visibleLayers.points && points && (
          <GeoJSON
            data={points}
            pointToLayer={(feature, latlng) => {
              return L.marker(latlng);
            }}
            onEachFeature={onEachFeature}
          />
        )}

        {/* Polygons */}
        {visibleLayers.polygons && polygons && (
          <GeoJSON
            data={polygons}
            style={stylePolygon}
            onEachFeature={onEachFeature}
          />
        )}

        {/* MultiPolygons */}
        {visibleLayers.multipolygons && multiPolygons && (
          <GeoJSON
            data={multiPolygons}
            style={styleMultiPolygon}
            onEachFeature={onEachFeature}
          />
        )}
      </MapContainer>

      <div className="map-footer">
        {mapMessage ? (
          <div>
            <strong>{mapMessage.message}</strong>
            {mapMessage.coords && <span> — lat: {mapMessage.coords.lat.toFixed(6)}, lng: {mapMessage.coords.lng.toFixed(6)}</span>}
          </div>
        ) : (
          <div>Click any marker, polygon, or the map to see details in the card.</div>
        )}
      </div>
    </div>
  );
}
