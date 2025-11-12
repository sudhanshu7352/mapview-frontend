import React, { createContext, useContext, useMemo } from "react";
import pointsGeoJSON from "../data/points.json";
import polygonGeoJSON from "../data/polygon.json";
import multiPolygonGeoJSON from "../data/multipolygon.json";

const SpatialDataContext = createContext(null);

export const SpatialDataProvider = ({ children }) => {
  // pretend fetch: wrap data so later swap to real fetch() is trivial
  const value = useMemo(() => ({
    getPoints: async () => pointsGeoJSON,
    getPolygons: async () => polygonGeoJSON,
    getMultiPolygons: async () => multiPolygonGeoJSON,
  }), []);

  return (
    <SpatialDataContext.Provider value={value}>
      {children}
    </SpatialDataContext.Provider>
  );
};

export const useSpatialData = () => {
  const ctx = useContext(SpatialDataContext);
  if (!ctx) throw new Error("useSpatialData must be used within SpatialDataProvider");
  return ctx;
};
