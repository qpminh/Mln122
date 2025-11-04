import { motion } from "framer-motion";

export default function MapLocations({ locations, moveToLocation }) {
  return (
    <>
      {locations.map((loc) => (
        <motion.button
          key={loc.id}
          className="absolute flex items-center justify-center text-sm font-semibold bg-white/90 rounded-full shadow-lg px-3 py-1 hover:scale-110 hover:bg-amber-200 transition-all"
          style={{ left: loc.x, top: loc.y }}
          onClick={() => moveToLocation(loc)}
        >
          {loc.label}
        </motion.button>
      ))}
    </>
  );
}
