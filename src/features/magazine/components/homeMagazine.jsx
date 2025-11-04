// import { useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { Button } from '@/components/ui/button';
// import { Card, CardContent } from '@/components/ui/card';
// import { BookOpen, Sparkles } from 'lucide-react';

// export default function TellStory() {
//   const [stage, setStage] = useState('book'); // Controls which part of the story is visible
//   const [sceneIndex, setSceneIndex] = useState(0); // Tracks which content section is being shown
//   const [isCorrect, setIsCorrect] = useState(null); // Tracks quiz result (true, false, or null)

//   // Scenes representing the journey before the quiz
//   const scenes = [
//     {
//       title: 'Multi-sector Economic System',
//       content:
//         'Vietnam’s socialist-oriented market economy features the coexistence of multiple sectors, fostering both cooperation and fair competition under state regulation.',
//       image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d',
//     },
//     {
//       title: 'The State as Key Regulator',
//       content:
//         'The Vietnamese government plays a leading role in steering the economy, ensuring that growth aligns with sustainability and social welfare.',
//       image: 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a',
//     },
//     {
//       title: 'Economic Growth with Social Progress',
//       content:
//         'Economic growth must go hand in hand with social justice, reducing inequality and promoting public welfare.',
//       image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f',
//     },
//   ];

//   // Handle starting the story (opens book)
//   const handleStart = () => setStage('journey');

//   // Continue journey or switch to quiz scene at the end
//   const handleContinue = () => {
//     if (sceneIndex < scenes.length - 1) {
//       setSceneIndex(sceneIndex + 1);
//     } else {
//       setStage('quiz');
//     }
//   };

//   // Handle quiz answer selection
//   const handleQuizEnd = (correct) => {
//     setIsCorrect(correct);
//     setTimeout(() => {
//       setStage('result');
//     }, 1000);
//   };

//   const [characterPos, setCharacterPos] = useState({ x: 50, y: 450 }); // Character position
//   const [currentLocation, setCurrentLocation] = useState(null); // Current visited location
//   const [visitedLocations, setVisitedLocations] = useState([]); // Track visited locations
//   const [isMoving, setIsMoving] = useState(false); // Character animation state
//   const [showQuiz, setShowQuiz] = useState(false); // Show quiz modal
//   const [currentQuiz, setCurrentQuiz] = useState(null); // Current quiz data
//   const [showHint, setShowHint] = useState(false); // Show hint modal
//   const [currentHint, setCurrentHint] = useState(null); // Current hint data

//   // Map locations with different types
//   const mapLocations = [
//     {
//       id: 1,
//       x: 50,
//       y: 450,
//       type: 'start',
//       title: 'Starting Point',
//       icon: '🏠',
//     },
//     {
//       id: 2,
//       x: 200,
//       y: 400,
//       type: 'hint',
//       title: 'Information Board',
//       icon: '📋',
//       hint: 'Next stop: Learn about the multi-sector system where different economic sectors work together!',
//       nextLocation: 3,
//     },
//     {
//       id: 3,
//       x: 350,
//       y: 350,
//       type: 'content',
//       title: 'Multi-sector Economic System',
//       icon: '🏢',
//       content: 'Vietnam's socialist-oriented market economy features the coexistence of multiple sectors, fostering both cooperation and fair competition under state regulation.',
//       image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d',
//     },
//     {
//       id: 4,
//       x: 500,
//       y: 300,
//       type: 'obstacle',
//       title: 'Quiz Challenge',
//       icon: '🚧',
//       quiz: {
//         question: 'What is the main feature of Vietnam\'s economic system?',
//         options: [
//           'Single state-owned sector',
//           'Multiple sectors with cooperation',
//           'Only private enterprises',
//           'No government regulation',
//         ],
//         correct: 1,
//       },
//     },
//     {
//       id: 5,
//       x: 650,
//       y: 250,
//       type: 'hint',
//       title: 'Direction Sign',
//       icon: '📋',
//       hint: 'Head to the government building to learn about state regulation!',
//       nextLocation: 6,
//     },
//     {
//       id: 6,
//       x: 750,
//       y: 200,
//       type: 'content',
//       title: 'The State as Key Regulator',
//       icon: '🏛️',
//       content: 'The Vietnamese government plays a leading role in steering the economy, ensuring that growth aligns with sustainability and social welfare.',
//       image: 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a',
//     },
//     {
//       id: 7,
//       x: 850,
//       y: 150,
//       type: 'obstacle',
//       title: 'Quiz Challenge',
//       icon: '🚧',
//       quiz: {
//         question: 'What role does the Vietnamese government play?',
//         options: [
//           'Minimal involvement',
//           'Leading role in steering economy',
//           'Only tax collection',
//           'No regulation',
//         ],
//         correct: 1,
//       },
//     },
//     {
//       id: 8,
//       x: 950,
//       y: 100,
//       type: 'content',
//       title: 'Economic Growth with Social Progress',
//       icon: '🌱',
//       content: 'Economic growth must go hand in hand with social justice, reducing inequality and promoting public welfare.',
//       image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f',
//     },
//     {
//       id: 9,
//       x: 1050,
//       y: 50,
//       type: 'finish',
//       title: 'Journey Complete!',
//       icon: '🏆',
//     },
//   ];

//   return (
//     <div className="relative min-h-screen bg-gradient-to-b from-pink-50 via-rose-50 to-sky-100 overflow-hidden font-[Poppins] flex flex-col items-center justify-center">
//       <AnimatePresence>
//         {/* --- BOOK COVER: interactive magazine-style entry --- */}
//         {stage === 'book' && (
//           <motion.div
//             key="book"
//             initial={{ opacity: 0, rotateY: -20 }}
//             animate={{ opacity: 1, rotateY: 0 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 1 }}
//             className="text-center p-6 cursor-grab select-none"
//           >
//             <motion.div
//               className="relative bg-white rounded-[2rem] shadow-2xl border w-[400px] h-[280px] mx-auto overflow-hidden flex flex-col justify-center items-center"
//               style={{ transformStyle: 'preserve-3d' }}
//               whileHover={{ scale: 1.02, rotateY: 10 }}
//             >
//               <BookOpen className="w-16 h-16 text-rose-600 mb-4 animate-pulse" />
//               <h1 className="text-2xl font-bold text-rose-800">Socialist-oriented Market Economy</h1>
//               <p className="text-sm text-gray-600 italic">A Whimsical Learning Journey</p>
//             </motion.div>
//             <motion.p className="mt-8 text-gray-600 italic">Scroll or click to open the magazine</motion.p>
//             <Button
//               onClick={handleStart}
//               className="bg-rose-500 hover:bg-rose-600 text-white px-6 py-3 rounded-full shadow-md mt-4"
//             >
//               Open the Magazine
//             </Button>
//           </motion.div>
//         )}

//         {/* --- JOURNEY SECTION: main reading content with moving car --- */}
//         {stage === 'journey' && (
//           <motion.div
//             key="journey"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 1 }}
//             className="relative w-full h-screen flex flex-col items-center justify-center"
//           >
//             {/* Decorative gradient background */}
//             <div className="absolute inset-0 bg-gradient-to-b from-sky-100 via-pink-50 to-amber-100 z-0 overflow-hidden">
//               <div className="absolute top-0 left-0 w-32 h-32 bg-pink-300 opacity-30 rounded-full blur-3xl animate-pulse" />
//               <div className="absolute bottom-10 right-10 w-40 h-40 bg-sky-300 opacity-30 rounded-full blur-3xl animate-pulse" />
//             </div>

//             {/* Scene content with focus on text */}
//             <motion.div
//               className="z-10 flex flex-col items-center text-center max-w-3xl px-6 bg-white/70 rounded-3xl shadow-xl backdrop-blur-md p-10"
//               initial={{ y: 50, opacity: 0 }}
//               animate={{ y: 0, opacity: 1 }}
//               transition={{ duration: 0.8, ease: 'easeOut' }}
//             >
//               <motion.img
//                 src={scenes[sceneIndex].image}
//                 alt="scene"
//                 className="rounded-2xl shadow-lg w-[500px] h-[280px] object-cover mb-6"
//                 initial={{ scale: 0.95 }}
//                 animate={{ scale: 1 }}
//                 transition={{ duration: 1.2, ease: 'easeInOut' }}
//               />
//               <h2 className="text-3xl font-bold text-rose-700 mb-3">
//                 {scenes[sceneIndex].title}
//               </h2>
//               <p className="text-gray-700 leading-relaxed text-lg mb-6">
//                 {scenes[sceneIndex].content}
//               </p>
//               <Button
//                 onClick={handleContinue}
//                 className="bg-rose-500 hover:bg-rose-600 text-white rounded-full px-8 py-3 mt-4 shadow-md"
//               >
//                 Continue Journey →
//               </Button>
//             </motion.div>
//           </motion.div>
//         )}

//         {/* --- QUIZ SCENE: separate page for question --- */}
//         {stage === 'quiz' && (
//           <motion.div
//             key="quiz"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.8 }}
//             className="flex flex-col items-center justify-center h-screen text-center bg-gradient-to-b from-amber-50 via-pink-50 to-sky-100"
//           >
//             <Card className="w-[460px] bg-white/95 shadow-xl backdrop-blur-md border border-rose-100">
//               <CardContent className="p-8">
//                 <h2 className="text-3xl font-bold text-rose-700 mb-4">Quiz Challenge</h2>
//                 <p className="text-gray-700 mb-6 font-medium">
//                   Which principle best defines Vietnam’s socialist-oriented market economy?
//                 </p>
//                 <div className="space-y-3">
//                   {['A: State-led growth', 'B: Private dominance', 'C: Balanced cooperation', 'D: Laissez-faire'].
//                     map((opt, i) => (
//                       <Button
//                         key={i}
//                         onClick={() => handleQuizEnd(opt.startsWith('C'))}
//                         className="w-full bg-rose-400 hover:bg-rose-500 text-white rounded-full py-2 text-lg shadow-sm"
//                       >
//                         {opt}
//                       </Button>
//                     ))}
//                 </div>
//                 {isCorrect === false && (
//                   <p className="text-rose-600 mt-4 font-medium">
//                     ❌ Incorrect! The correct answer is <strong>C: Balanced cooperation</strong>.
//                   </p>
//                 )}
//                 {isCorrect === true && (
//                   <p className="text-green-600 mt-4 font-medium">✅ Correct! Well done!</p>
//                 )}
//               </CardContent>
//             </Card>
//           </motion.div>
//         )}

//         {/* --- RESULT SCENE: final congratulation --- */}
//         {stage === 'result' && (
//           <motion.div
//             key="result"
//             initial={{ opacity: 0, scale: 0.95 }}
//             animate={{ opacity: 1, scale: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.8 }}
//             className="flex flex-col items-center justify-center h-screen text-center bg-gradient-to-b from-rose-50 to-sky-100"
//           >
//             <Sparkles className="w-16 h-16 mb-4 text-green-500 animate-bounce" />
//             <h2 className="text-3xl font-bold text-rose-800 mb-3">Congratulations!</h2>
//             <p className="text-gray-600 mb-4 text-lg">
//               You’ve completed the journey through Vietnam’s socialist-oriented market economy!
//             </p>
//             <div className="mt-6 flex gap-4">
//               <Button
//                 onClick={() => {
//                   setStage('journey');
//                   setSceneIndex(0);
//                 }}
//                 className="bg-rose-500 hover:bg-rose-600 text-white rounded-full px-6 py-3 shadow-md"
//               >
//                 Replay Journey
//               </Button>
//               <Button
//                 onClick={() => setStage('book')}
//                 className="bg-white text-rose-600 border border-rose-200 rounded-full px-6 py-3 shadow-sm"
//               >
//                 Back to Cover
//               </Button>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }
