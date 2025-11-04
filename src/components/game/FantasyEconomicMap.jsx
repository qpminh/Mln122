import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import LoopWrapper from "./LoopWrapper";
import StageWrapper from "./StageWrapper";
import MapLocations from "./MapLocations";
import PlayerCharacter from "./PlayerCharacter";

export default function FantasyEconomicMap() {
  const [stage, setStage] = useState("map");
  const [characterPos, setCharacterPos] = useState({ x: 100, y: 400 });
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
      content:
        "In this realm, state, private, and collective sectors work together under wise regulation — a balance of freedom and guidance.",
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
      content:
        "The King (State) guides the economic knights toward sustainable growth and fairness across the land.",
      image: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad",
    },
    {
      id: 6,
      x: 1120,
      y: 260,
      label: "🧙‍♂️ Final Quiz",
      type: "quiz",
      quiz: {
        question: "What role does the Vietnamese government play?",
        options: [
          "Minimal involvement",
          "Leading and regulating the economy",
          "Only collecting taxes",
          "Promoting private monopolies",
        ],
        correct: 1,
      },
    },
  ];

  const moveToLocation = (loc) => {
    setCharacterPos({ x: loc.x, y: loc.y });
    setTimeout(() => {
      setSelectedLocation(loc);
      if (loc.type === "content") setStage("content");
      else if (loc.type === "quiz") setStage("quiz");
    }, 700);
  };

  const handleQuizAnswer = (optionIndex) => {
    const correct = optionIndex === selectedLocation.quiz.correct;
    setQuizResult(correct);
    setTimeout(() => {
      setQuizResult(null);
      setStage("map");
    }, 1500);
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-[#f9e4b7] via-[#f8d9a0] to-[#f4c57a] overflow-hidden flex flex-col items-center justify-center font-[Poppins]">
      <h1 className="text-5xl font-extrabold text-amber-900 drop-shadow-xl mb-4 text-center">
        🗺️ Fantasy Economic Map
      </h1>

      <div className="relative w-[1200px] h-[600px] border-8 border-amber-700 rounded-[30px] overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.4)]">
        <LoopWrapper>
          <StageWrapper>
            <PlayerCharacter position={characterPos} />
            <MapLocations locations={locations} moveToLocation={moveToLocation} />
          </StageWrapper>
        </LoopWrapper>
      </div>

      {/* Content & Quiz Modals */}
      <AnimatePresence mode="wait">
        {stage === "content" && selectedLocation && (
          <motion.div
            key="content-page"
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
          >
            <motion.div className="bg-white rounded-3xl shadow-2xl p-10 max-w-3xl text-center border-4 border-amber-700">
              <motion.img
                src={selectedLocation.image}
                alt="scene"
                className="rounded-2xl shadow-md w-full h-[250px] object-cover mb-6"
              />
              <h2 className="text-3xl font-bold text-amber-900 mb-3">{selectedLocation.title}</h2>
              <p className="text-gray-700 leading-relaxed text-lg mb-6">{selectedLocation.content}</p>
              <button
                onClick={() => setStage("map")}
                className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-full font-semibold"
              >
                ← Back to Map
              </button>
            </motion.div>
          </motion.div>
        )}

        {stage === "quiz" && selectedLocation && (
          <motion.div
            key="quiz-page"
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
          >
            <motion.div className="bg-white rounded-3xl shadow-2xl p-10 max-w-3xl text-center border-4 border-amber-700">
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
                onClick={() => setStage("map")}
                className="mt-6 bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-full font-semibold"
              >
                ← Back to Map
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
