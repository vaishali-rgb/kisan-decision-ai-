'use client';

import { useState, useEffect, useCallback } from 'react';

export type LocationPermissionStatus =
  | 'idle'
  | 'requesting'
  | 'granted'
  | 'denied'
  | 'unavailable'
  | 'manual';

export interface FarmerLocationState {
  city: string;
  stateName: string;
  district: string;
  status: LocationPermissionStatus;
  errorMessage?: string;
  isModalOpen: boolean;
}

export function useFarmerLocation(defaultCity: string = '') {
  const [city, setCity] = useState<string>(() => {
    if (typeof window !== 'undefined') return localStorage.getItem('kisan_farmer_city') || defaultCity || '';
    return defaultCity || '';
  });
  const [stateName, setStateName] = useState<string>(() => {
    if (typeof window !== 'undefined') return localStorage.getItem('kisan_farmer_state_name') || 'India';
    return 'India';
  });
  const [district, setDistrict] = useState<string>(() => {
    if (typeof window !== 'undefined') return localStorage.getItem('kisan_farmer_district') || defaultCity || '';
    return defaultCity || '';
  });
  const [status, setStatus] = useState<LocationPermissionStatus>(() => {
    if (typeof window !== 'undefined' && localStorage.getItem('kisan_farmer_city')) return 'manual';
    return 'idle';
  });
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedCity = localStorage.getItem('kisan_farmer_city');
      const savedState = localStorage.getItem('kisan_farmer_state_name');
      const savedDistrict = localStorage.getItem('kisan_farmer_district');

      if (savedCity) {
        setCity(savedCity);
        if (savedState) setStateName(savedState);
        if (savedDistrict) setDistrict(savedDistrict);
        setStatus('manual');
      }
    }
  }, []);

  const requestBrowserLocation = useCallback(() => {
    if (typeof window === 'undefined') return;

    if (!navigator?.geolocation) {
      setStatus('unavailable');
      setErrorMessage('Browser does not support GPS location.');
      setIsModalOpen(true);
      return;
    }

    setStatus('requesting');
    setErrorMessage('');

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        try {
          const res = await fetch(`/api/geocode?lat=${latitude}&lon=${longitude}`);
          const data = await res.json();

          if (data.success && data.city) {
            setCity(data.city);
            setStateName(data.state || 'India');
            setDistrict(data.district || data.city);
            setStatus('granted');
            setIsModalOpen(false);

            localStorage.setItem('kisan_farmer_city', data.city);
            localStorage.setItem('kisan_farmer_state_name', data.state || 'India');
            localStorage.setItem('kisan_farmer_district', data.district || data.city);
          } else {
            setStatus('unavailable');
            setErrorMessage(data.error || 'Could not determine city from coordinates.');
            setIsModalOpen(true);
          }
        } catch (fetchErr) {
          console.warn('Geocoding request failed:', fetchErr);
          setStatus('unavailable');
          setErrorMessage('Network error while resolving city.');
          setIsModalOpen(true);
        }
      },
      (err) => {
        console.warn('Geolocation permission or error:', err.message);
        if (err.code === 1) {
          setStatus('denied');
          setErrorMessage('स्थान अनुमति अस्वीकृत हुई। कृपया अपना शहर मैन्युअल रूप से चुनें।');
        } else {
          setStatus('unavailable');
          setErrorMessage('जीपीएस सिग्नल नहीं मिला। कृपया अपना शहर चुनें।');
        }
        setIsModalOpen(true);
      },
      { timeout: 8000, maximumAge: 60000, enableHighAccuracy: false }
    );
  }, []);

  const setManualLocation = useCallback((newCity: string, newState: string = 'India') => {
    const cleanCity = newCity.trim();
    if (!cleanCity) return;

    setCity(cleanCity);
    setStateName(newState);
    setDistrict(cleanCity);
    setStatus('manual');
    setIsModalOpen(false);

    if (typeof window !== 'undefined') {
      localStorage.setItem('kisan_farmer_city', cleanCity);
      localStorage.setItem('kisan_farmer_state_name', newState);
      localStorage.setItem('kisan_farmer_district', cleanCity);
    }
  }, []);

  return {
    city: city || 'Navsari',
    stateName,
    district: district || city || 'Navsari',
    status,
    errorMessage,
    isModalOpen,
    setIsModalOpen,
    requestBrowserLocation,
    setManualLocation,
  };
}
