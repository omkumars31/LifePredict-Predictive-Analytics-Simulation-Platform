import { useState, useEffect } from "react";

export default function MiniGames() {
  const today = new Date().toLocaleDateString("en-CA");
  const [activeGame, setActiveGame] = useState(null);
  const [scores, setScores] = useState({
    eye: "-",
    memory: "-",
    lung: "-",
  });
  // LOAD SCORE
useEffect(() => {
  const saved = JSON.parse(localStorage.getItem("miniGameScores"));

  if (saved && saved.date === today) {
    setScores(saved.scores);
  } else {
    localStorage.removeItem("miniGameScores");
  }
}, []);

// SAVE SCORE
useEffect(() => {
  localStorage.setItem(
    "miniGameScores",
    JSON.stringify({
      date: today,
      scores,
    })
  );
}, [scores]);

  return (
    <div className="bg-white p-4 rounded-xl shadow">
      {/* HEADER */}
      <h2 className="font-bold text-lg">Health Micro Tests</h2>
      <p className="text-sm text-gray-500 mb-4">
        Improve Focus, Eye Sight & Breathing capacity
      </p>

      {/* BUTTONS */}
      {!activeGame && (
        <div className="flex flex-col gap-3">
          <button
            onClick={() => setActiveGame("eye")}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-2 rounded-lg"
          >
            Eye Test
          </button>

          <button
            onClick={() => setActiveGame("lung")}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-2 rounded-lg"
          >
            Lung Capacity Test
          </button>

          <button
            onClick={() => setActiveGame("memory")}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-2 rounded-lg"
          >
            Memory Test
          </button>
        </div>
      )}

      {/* GAME AREA */}
      {activeGame === "eye" && (
        <EyeGame
          goBack={() => setActiveGame(null)}
          setScore={(s) =>
            setScores((prev) => ({ ...prev, eye: s }))
          }
        />
      )}

      {activeGame === "lung" && (
        <LungGame
          goBack={() => setActiveGame(null)}
          setScore={(s) =>
            setScores((prev) => ({ ...prev, lung: s }))
          }
        />
      )}

      {activeGame === "memory" && (
        <MemoryGame
          goBack={() => setActiveGame(null)}
          setScore={(s) =>
            setScores((prev) => ({ ...prev, memory: s }))
          }
        />
      )}

      {/* SCORE CARD */}
      <div className="mt-6 p-3 bg-gray-100 rounded-lg">
        <h3 className="font-semibold">Today's Score</h3>
        <p>Eye: {scores.eye} / 12</p>
        <p>Memory: {scores.memory} / 4</p>
        <p>Lung: {scores.lung} sec</p>
        
      </div>

      
    </div>
    
  );
}

//////////////////////////////////////////////
// 👁 EYE GAME (INSIDE CARD)
//////////////////////////////////////////////

function EyeGame({ goBack, setScore }) {
  const MAX = 12;

  const [level, setLevel] = useState(1);
  const [grid, setGrid] = useState([]);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    generateGrid(level);
  }, [level]);

  const generateGrid = (lvl) => {
    const size = Math.min(2 + Math.floor(lvl / 2), 6);
    const total = size * size;
    const diffIndex = Math.floor(Math.random() * total);

    const cells = [];
    for (let i = 0; i < total; i++) {
      cells.push({ id: i, isDifferent: i === diffIndex });
    }

    setGrid(cells);
  };

  const handleClick = (cell) => {
    if (gameOver) return;

    if (cell.isDifferent) {
      if (level === MAX) {
        setGameOver(true);
        setScore(level);
      } else {
        setLevel((l) => l + 1);
      }
    } else {
      setGameOver(true);
      setScore(level);
    }
  };

  const feedback =
    level <= 4
      ? "Poor Vision"
      : level <= 8
      ? "Average Vision"
      : level <= 11
      ? "Good Vision"
      : "Excellent Vision";

      

  return (
    <div>
      <button onClick={goBack} className="text-sm text-blue-500 mb-2">
        ← Back
      </button>

      {!gameOver ? (
        <>
          <h3 className="font-semibold">Level {level}</h3>

          <div
            className="grid gap-2 mt-3"
            style={{
              gridTemplateColumns: `repeat(${Math.min(
                2 + Math.floor(level / 2),
                6
              )},1fr)`,
            }}
          >
            {grid.map((cell) => (
              <div
                key={cell.id}
                onClick={() => handleClick(cell)}
                className={`h-12 rounded cursor-pointer ${
                  cell.isDifferent
                    ? "bg-green-300"
                    : "bg-green-400"
                }`}
              />
            ))}
          </div>
        </>
      ) : (
        <div className="mt-4">
          <h3 className="font-bold">Score: {level}</h3>
          <p>{feedback}</p>

          <button
            onClick={() => {
              setLevel(1);
              setGameOver(false);
            }}
            className="mt-3 px-3 py-1 bg-blue-500 text-white rounded"
          >
            Restart
          </button>
        </div>
      )}
    </div>
  );
}

//////////////////////////////////////////////
// 🫁 LUNG GAME
//////////////////////////////////////////////

function LungGame({ goBack, setScore }) {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (running) {
      interval = setInterval(() => {
        setTime((t) => t + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [running]);

  return (
    <div>
      <button onClick={goBack} className="text-sm text-blue-500 mb-2">
        ← Back
      </button>

      <h3 className="font-semibold">Breathing Test</h3>

      <p className="text-xl mt-3">{time}s</p>

      {!running ? (
        <button
          onClick={() => {
            setTime(0);
            setRunning(true);
          }}
          className="mt-3 bg-blue-500 text-white px-3 py-1 rounded"
        >
          Start
        </button>
      ) : (
        <button
          onClick={() => {
            setRunning(false);
            setScore(time);
          }}
          className="mt-3 bg-red-500 text-white px-3 py-1 rounded"
        >
          Stop
        </button>
      )}
    </div>
  );
}

//////////////////////////////////////////////
// 🧠 MEMORY GAME
//////////////////////////////////////////////

function MemoryGame({ goBack, setScore }) {
  const icons = ["🍎", "🍌", "🍇", "🍓"];

  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);

  useEffect(() => {
    const shuffled = [...icons, ...icons]
      .sort(() => Math.random() - 0.5)
      .map((icon, i) => ({ id: i, icon }));

    setCards(shuffled);
  }, []);

  useEffect(() => {
    if (matched.length === icons.length) {
      setScore(matched.length);
    }
  }, [matched]);

  const handleFlip = (card) => {
    if (flipped.length === 2 || flipped.includes(card.id)) return;

    const newFlip = [...flipped, card.id];
    setFlipped(newFlip);

    if (newFlip.length === 2) {
      const [a, b] = newFlip;

      if (cards[a].icon === cards[b].icon) {
        setMatched((prev) => [...prev, cards[a].icon]);
      }

      setTimeout(() => setFlipped([]), 600);
    }
  };

  return (
    <div>
      <button onClick={goBack} className="text-sm text-blue-500 mb-2">
        ← Back
      </button>

      <h3 className="font-semibold">Memory Game</h3>

      <div className="grid grid-cols-4 gap-2 mt-3">
        {cards.map((card) => {
          const open =
            flipped.includes(card.id) ||
            matched.includes(card.icon);

          return (
            <div
              key={card.id}
              onClick={() => handleFlip(card)}
              className="h-12 bg-gray-200 flex items-center justify-center rounded cursor-pointer"
            >
              {open ? card.icon : "?"}
            </div>
          );
        })}
      </div>
    </div>
  );
}