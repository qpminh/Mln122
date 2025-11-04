import React, { useState, useEffect } from "react";
import { Loop, Stage, TileMap, Sprite } from "react-game-kit";
import { motion, AnimatePresence } from "framer-motion";

const PageContent = ({ title, content, image, onBack }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.9 }}
    transition={{ duration: 0.8 }}
    className="fixed inset-0 bg-white/95 flex flex-col items-center justify-center p-6 z-50"
  >
    <img src={image} alt="" className="w-96 h-48 object-cover rounded-lg mb-4 shadow-lg" />
    <h2 className="text-3xl font-bold text-yellow-800 mb-2">{title}</h2>
    <p className="text-gray-700 text-lg mb-6">{content}</p>
    <button
      className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-full shadow-md"
      onClick={onBack}
    >
      Back to Map
    </button>
  </motion.div>
);

export default function FantasyMapAdvanced() {
  const [characterPos, setCharacterPos] = useState({ x: 100, y: 450 });
  const [path, setPath] = useState([]);
  const [currentPathIndex, setCurrentPathIndex] = useState(0);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [hint, setHint] = useState(null);
  const [currentPage, setCurrentPage] = useState(null);

  const locations = [
    { id: 1, x: 100, y: 450, type: "start", label: "🏰 Start" },
    { id: 2, x: 300, y: 380, type: "hint", label: "🧭 Hint", hint: "Next stop: Market of Many Sectors" },
    { id: 3, x: 520, y: 320, type: "content", label: "🌇 Market",
      title: "Multi-sector Economic Realm",
      content: "State, private, and collective sectors work together under wise regulation.",
      image: "https://images.unsplash.com/photo-1581092160562-40aa08e78838" },
    { id: 4, x: 740, y: 300, type: "quiz", label: "🔮 Quiz", hint: "Test your knowledge!" },
    { id: 5, x: 940, y: 280, type: "content", label: "🏛 Castle",
      title: "The State as Regulator",
      content: "The King guides economic knights toward sustainable growth and fairness.",
      image: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad" }
  ];

  // Move along path
  useEffect(() => {
    if (!path.length || currentPathIndex >= path.length) return;
    const interval = setInterval(() => {
      setCharacterPos((prev) => {
        const target = path[currentPathIndex];
        const dx = target.x - prev.x;
        const dy = target.y - prev.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 4) {
          setCurrentPathIndex((idx) => idx + 1);
          return prev;
        }
        const step = 4;
        return { x: prev.x + (dx / dist) * step, y: prev.y + (dy / dist) * step };
      });
    }, 16);
    return () => clearInterval(interval);
  }, [path, currentPathIndex]);

  useEffect(() => { setOffset({ x: characterPos.x - 512, y: characterPos.y - 288 }); }, [characterPos]);

  const handleClickLocation = (loc) => {
    setHint(null);
    setCurrentPathIndex(0);
    setPath(generatePath(characterPos, loc));
  };

  const generatePath = (start, end) => {
    // Simple straight line path with intermediate points for smooth walking
    const steps = 50;
    const pathArray = [];
    for (let i = 1; i <= steps; i++) {
      pathArray.push({
        x: start.x + ((end.x - start.x) * i) / steps,
        y: start.y + ((end.y - start.y) * i) / steps
      });
    }
    return pathArray;
  };

  useEffect(() => {
    if (!path.length || currentPathIndex < path.length) return;
    const target = locations.find(
      (l) => Math.hypot(l.x - characterPos.x, l.y - characterPos.y) < 10
    );
    if (target) {
      if (target.type === "hint") setHint(target.hint);
      if (target.type === "content" || target.type === "quiz") setCurrentPage(target);
      setPath([]);
    }
  }, [characterPos, path]);

  return (
    <div className="relative w-full h-screen bg-gradient-to-b from-[#fdf6e4] via-[#fbead6] to-[#f5d9c1] overflow-hidden">
      <Loop>
        <Stage width={1024} height={576} className="relative overflow-hidden">
          <TileMap
            src="https://i.imgur.com/B5fDq1P.png"
            tileSize={32}
            columns={32}
            rows={18}
            layers={[Array(32 * 18).fill(0)]}
            style={{ transform: `translate(${-offset.x}px, ${-offset.y}px)`, transition: "transform 0.1s linear" }}
          />
          <Sprite
            src="https://i.imgur.com/YOUR_CHARACTER_SPRITE.png"
            style={{ position: "absolute", left: characterPos.x, top: characterPos.y, width: 48, height: 48 }}
          />
        </Stage>
      </Loop>
      {locations.map((loc) => (
        <button
          key={loc.id}
          className="absolute bg-white/80 rounded-full px-2 py-1 shadow-md hover:bg-yellow-200 transition"
          style={{ left: loc.x, top: loc.y }}
          onClick={() => handleClickLocation(loc)}
        >
          {loc.label}
        </button>
      ))}
      <AnimatePresence>
        {hint && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-white/90 px-4 py-2 rounded-lg shadow-md font-semibold"
          >
            {hint}
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {currentPage && <PageContent {...currentPage} onBack={() => setCurrentPage(null)} />}
      </AnimatePresence>
    </div>
  );
}
