import React from "react";

export default function MapComponent() {
  return (
    <div style={{ marginTop: 20 }}>
      <iframe
        title="Mapa"
        width="100%"
        height="250"
        style={{ border: 0, borderRadius: 12 }}
        src="https://www.google.com/maps?q=-23.55052,-46.633308&z=15&output=embed"
        loading="lazy"
      />
    </div>
  );
}