// ViewModel générique (Exo 19.7) : retourne `value` seulement après `delay` ms sans changement.
import { useState, useEffect } from "react";

export const useDebouncedValue = <T>(value: T, delay: number): T => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // Chaque changement de value annule le timeout précédent (nettoyage)
    // et en programme un nouveau : seule la dernière valeur est retenue.
    const timeoutId = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timeoutId);
  }, [value, delay]);

  return debouncedValue;
};