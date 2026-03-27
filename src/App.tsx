import { useEffect, useRef } from 'react';
import IndustrialTerrainGame from './game/Game';
import './App.css';

function App() {
  const gameRef = useRef<IndustrialTerrainGame | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current && !gameRef.current) {
      gameRef.current = new IndustrialTerrainGame('game-container');
    }

    return () => {
      if (gameRef.current) {
        gameRef.current.destroy();
        gameRef.current = null;
      }
    };
  }, []);

  return (
    <div className="app">
      <div id="game-container" ref={containerRef} className="game-container" />
    </div>
  );
}

export default App;
