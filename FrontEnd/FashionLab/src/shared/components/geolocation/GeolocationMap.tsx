// React
import React, { useState } from 'react';
// React-Leaflet
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
// Shared
import { IUbication } from '@/shared/interfaces/geolocation/IUbication';

const DefaultIcon = L.icon({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  tooltipAnchor: [16, -28],
  shadowSize: [41, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

const GeolocationMap: React.FC<IUbication> = ({ lat, lon, display_name }) => {
  return (
    <div style={{ height: '300px', width: '100%' }}>
      <MapContainer center={[lat, lon]} zoom={16} style={{ height: '300px', width: '100%' }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Marker position={[lat, lon]}>
          <Popup>{display_name}</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
};

export default GeolocationMap;
