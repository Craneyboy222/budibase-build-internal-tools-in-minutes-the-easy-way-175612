import React from 'react';
import { GoogleMap, LoadScript } from '@react-google-maps/api';

interface MapProps {
  center: { lat: number; lng: number };
  zoom: number;
  className?: string;
}

const containerStyle = {
  width: '100%',
  height: '400px'
};

const Map: React.FC<MapProps> = ({ center, zoom, className }) => {
  return (
    <LoadScript googleMapsApiKey="YOUR_GOOGLE_MAPS_API_KEY">
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={center}
        zoom={zoom}
        className={className}
      />
    </LoadScript>
  );
};

export default Map;
