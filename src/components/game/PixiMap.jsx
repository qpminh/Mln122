// PixiMap.jsx
import React, { useState } from "react";
import { Stage, Sprite } from "@pixi/react";
import Character from "./Character";
import { AnimatePresence, motion } from "framer-motion";

// Assets
const mapImg = "https://cdn.pixabay.com/photo/2020/06/01/22/28/fantasy-map-5248762_1280.jpg";
const characterImg = "https://cdn-icons-png.flaticon.com/512/235/235430.png";

export default function PixiMap() {
  const [charTarget, setCharTarget] = useState({ x: 100, y: 400 });
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [quizResult, setQuizResult] = useState(null);

  const locations = [
    { id: 1, x: 100, y: 400, label: "🏰 Kingdom Start", type: "start" },
    { id: 2, x: 300, y: 340, label: "🛤️ The Trade Path", type: "path" },
    {
      id: 3,
      x: 520,
      y: 320,
      label: "🌇 Market of Sectors",
      type: "content",
      title: "Vietnam’s Multi-sector Economic Realm",
      content: "State, private, and collective sectors work together under wise regulation — a balance of freedom and guidance.",
      image: "https://images.unsplash.com/photo-1581092160562-40aa08e78838",
    },
    {
      id: 4,
      x: 740,
      y: 300,
      label: "🔮 Quiz of Balance",
      type: "quiz",
      quiz: {
        question: "What defines Vietnam’s socialist-oriented market economy?",
        options: [
          "A single private sector",
          "Multiple sectors with state regulation",
          "Only foreign investment",
          "No government involvement",
        ],
        correct: 1,
      },
    },
    {
      id: 5,
      x: 940,
      y: 280,
      label: "🏛 Castle of Governance",
      type: "content",
      title: "The State as Regulator",
      content: "The King (State) guides the economic knights toward sustainable growth and fairness across the land.",
      image: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad",
    },
  ];

  const moveToLocation = (loc) => {
    setCharTarget({ x: loc.x, y: loc.y });
    setTimeout(() => {
      setSelectedLocation(loc.type === "start" || loc.type === "path" ? null : loc);
    }, 700); // sync với easing movement
  };

  const handleQuizAnswer = (i) => {
    const correct = i === selectedLocation.quiz.correct;
    setQuizResult(correct);
    setTimeout(() => {
      setQuizResult(null);
      setSelectedLocation(null);
    }, 1500);
  };

  return (
    <div className="relative w-full h-screen bg-gradient-to-b from-[#f9e4b7] via-[#f8d9a0] to-[#f4c57a] overflow-hidden flex flex-col items-center justify-center font-[Poppins]">
      <h1 className="text-5xl font-extrabold text-amber-900 drop-shadow-xl mb-4 text-center">
        🗺️ Fantasy Economic Map
      </h1>

      <div className="relative w-[1200px] h-[600px] border-8 border-amber-700 rounded-[30px] overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.4)]">
        <Stage width={1200} height={600} options={{ backgroundColor: 0xe5d3a1 }}>
          {/* Map */}
          <Sprite image={mapImg} width={1200} height={600} />

          {/* Character */}
          <Character image={characterImg} targetPos={charTarget} />

          {/* Locations */}
          {locations.map((loc) => (
            <Sprite
              key={loc.id}
              x={loc.x}
              y={loc.y}
              interactive
              pointerdown={() => moveToLocation(loc)}
              anchor={0.5}
              width={48}
              height={48}
              image="https://cdn-icons-png.flaticon.com/512/252/252025.png"
            />
          ))}
        </Stage>
      </div>

      {/* Content / Quiz Modal */}
      <AnimatePresence>
        {selectedLocation && selectedLocation.type === "content" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
          >
            <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-3xl text-center border-4 border-amber-700">
              <img
                src={selectedLocation.image}
                alt="scene"
                className="rounded-2xl shadow-md w-full h-[250px] object-cover mb-6"
              />
              <h2 className="text-3xl font-bold text-amber-900 mb-3">{selectedLocation.title}</h2>
              <p className="text-gray-700 leading-relaxed text-lg mb-6">{selectedLocation.content}</p>
              <button
                onClick={() => setSelectedLocation(null)}
                className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-full font-semibold"
              >
                ← Back to Map
              </button>
            </div>
          </motion.div>
        )}

        {selectedLocation && selectedLocation.type === "quiz" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
          >
            <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-3xl text-center border-4 border-amber-700">
              <h2 className="text-3xl font-bold text-amber-900 mb-5">{selectedLocation.quiz.question}</h2>
              <div className="space-y-3">
                {selectedLocation.quiz.options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => handleQuizAnswer(i)}
                    className="w-full bg-amber-100 hover:bg-amber-200 text-gray-800 font-medium rounded-full py-2"
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {quizResult !== null && (
                <p className={`mt-5 text-xl font-bold ${quizResult ? "text-green-600" : "text-red-600"}`}>
                  {quizResult ? "✨ Correct!" : "💭 Try again!"}
                </p>
              )}
              <button
                onClick={() => setSelectedLocation(null)}
                className="mt-6 bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-full font-semibold"
              >
                ← Back to Map
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
