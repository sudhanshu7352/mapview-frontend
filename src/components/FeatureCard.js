import React from "react";

function prettyJSON(obj) {
  try {
    return JSON.stringify(obj, null, 2);
  } catch {
    return String(obj);
  }
}

export default function FeatureCard({ feature }) {
  if (!feature) {
    return (
      <div className="card empty">
        <h3>No selection</h3>
        <p>Click on a marker, polygon, multi-polygon, or anywhere on the map.</p>
      </div>
    );
  }

  // map-click handler shape
  if (feature.type === "map-click") {
    return (
      <div className="card">
        <h3>Map Click</h3>
        <p>{feature.message}</p>
        <pre>{prettyJSON(feature.coords)}</pre>
      </div>
    );
  }

  const geometry = feature.geometry || {};
  const props = feature.properties || {};

  return (
    <div className="card">
      <h3>Feature Details</h3>
      <div><strong>Geometry Type:</strong> {geometry.type || "Unknown"}</div>
      {props.name && <div><strong>Name:</strong> {props.name}</div>}
      {props.title && <div><strong>Title:</strong> {props.title}</div>}
      <div style={{ marginTop: 8 }}>
        <strong>Properties</strong>
        <pre className="props-pre">{prettyJSON(props)}</pre>
      </div>
        {props.description && (
            <div style={{ marginTop: 6 }}>
                <strong>Description:</strong> {props.description}
            </div>
        )}
      <div style={{ marginTop: 8 }}>
        <strong>Geometry (excerpt)</strong>
        <pre className="props-pre">{prettyJSON(geometry)}</pre>
      </div>
    </div>
  );
}
