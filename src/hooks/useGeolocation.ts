import { useState, useEffect } from 'react';

interface Geolocation {
  latitude: number | null;
  longitude: number | null;
}

export const useGeolocation = (): Geolocation => {
  const [location, setLocation] = useState<Geolocation>({
    latitude: null,
    longitude: null
  });

  useEffect(() => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition((position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        });
      });
    }
  }, []);

  return location;
};