import { useState, useEffect } from "react";
import { Box, Button, Stack, Typography } from "@mui/material";

interface CookingTimerProps {
  minutes: number; // durée de cuisson de la recette
}

const formatTime = (totalSeconds: number) => {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
};

const CookingTimer = ({ minutes }: CookingTimerProps) => {
  const totalSeconds = minutes * 60;
  const [remaining, setRemaining] = useState(totalSeconds);
  const [isRunning, setIsRunning] = useState(false);

  // Exo 18.4 : un timeout par seconde ; plus rien n'est programmé à 0
  useEffect(() => {
    if (!isRunning || remaining <= 0) return; // rien à démarrer → rien à nettoyer

    const timeoutId = setTimeout(() => {
      setRemaining((prev) => prev - 1);
    }, 1000);

    // Nettoyage : pause, seconde suivante, ou départ de la page (unmount)
    return () => clearTimeout(timeoutId);
  }, [isRunning, remaining]);

  const isFinished = remaining <= 0;

  const reset = () => {
    setIsRunning(false);
    setRemaining(totalSeconds);
  };

  return (
    <Box sx={{ mt: 3 }}>
      <Typography variant="h6">Minuteur de cuisson</Typography>
      <Typography variant="h3" sx={{ my: 1 }}>
        {isFinished ? "Terminé !" : formatTime(remaining)}
      </Typography>
      <Stack direction="row" spacing={2}>
        <Button
          variant="contained"
          disabled={isFinished}
          onClick={() => setIsRunning((prev) => !prev)}
        >
          {isRunning ? "Pause" : "Démarrer"}
        </Button>
        <Button variant="outlined" onClick={reset}>Réinitialiser</Button>
      </Stack>
    </Box>
  );
};

export default CookingTimer;