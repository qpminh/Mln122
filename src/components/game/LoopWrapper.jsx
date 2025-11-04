import { createContext, useEffect, useRef } from "react";

export const LoopContext = createContext(null);

export default function LoopWrapper({ children, fps = 60 }) {
  const loopRef = useRef({ subscribers: new Set() });

  useEffect(() => {
    const interval = setInterval(() => {
      loopRef.current.subscribers.forEach((fn) => fn());
    }, 1000 / fps);

    return () => clearInterval(interval);
  }, [fps]);

  const subscribe = (fn) => {
    loopRef.current.subscribers.add(fn);
    return () => loopRef.current.subscribers.delete(fn);
  };

  return (
    <LoopContext.Provider value={{ subscribe }}>
      {children}
    </LoopContext.Provider>
  );
}
