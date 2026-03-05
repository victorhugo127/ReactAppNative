import React from "react";
import MapView, { Marker } from "react-native-maps";

export default function MapComponent() {
  return (
    <MapView
      style={{ width: "100%", height: 250, marginTop: 20, borderRadius: 12 }}
      initialRegion={{
        latitude: -23.55052,
        longitude: -46.633308,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01
      }}
    >
      <Marker
        coordinate={{
          latitude: -23.55052,
          longitude: -46.633308
        }}
        title="Aramorais"
        description="Nossa localização"
      />
    </MapView>
  );
}