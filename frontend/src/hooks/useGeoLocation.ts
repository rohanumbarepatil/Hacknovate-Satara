import { useCallback, useEffect, useRef, useState } from "react";

interface Position {
  lat: number;
  lng: number;
}

interface GeoLocationState {
  position: Position | null;
  error: string | null;
  isWatching: boolean;
}

/**
 * Hook that provides geolocation data with optional real-time tracking via watchPosition.
 *
 * @param watch - If true, continuously watches position changes (default: false).
 *                Set to `true` for SOS/emergency live tracking.
 * @param options - Geolocation API options (timeout, enableHighAccuracy, etc.)
 */
export const useGeoLocation = (
  watch: boolean = false,
  options: PositionOptions = { enableHighAccuracy: true, timeout: 10000, maximumAge: 5000 }
): GeoLocationState & { stopWatching: () => void } => {
  const [position, setPosition] = useState<Position | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isWatching, setIsWatching] = useState(false);
  const watchIdRef = useRef<number | null>(null);

  const onSuccess = useCallback((pos: GeolocationPosition) => {
    setPosition({ lat: pos.coords.latitude, lng: pos.coords.longitude });
    setError(null);
  }, []);

  const onError = useCallback((err: GeolocationPositionError) => {
    switch (err.code) {
      case err.PERMISSION_DENIED:
        setError("Location permission denied. Please enable GPS access.");
        break;
      case err.POSITION_UNAVAILABLE:
        setError("Location unavailable. Check your device GPS.");
        break;
      case err.TIMEOUT:
        setError("Location request timed out. Try again.");
        break;
      default:
        setError("Unable to access location");
    }
  }, []);

  const stopWatching = useCallback(() => {
    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
      setIsWatching(false);
    }
  }, []);

  useEffect(() => {
    if (!("geolocation" in navigator)) {
      setError("Geolocation is not supported by this browser");
      return;
    }

    if (watch) {
      // Continuous tracking
      watchIdRef.current = navigator.geolocation.watchPosition(onSuccess, onError, options);
      setIsWatching(true);
    } else {
      // Single-shot (default)
      navigator.geolocation.getCurrentPosition(onSuccess, onError, options);
    }

    return () => {
      stopWatching();
    };
  }, [watch, onSuccess, onError, options, stopWatching]);

  return { position, error, isWatching, stopWatching };
};