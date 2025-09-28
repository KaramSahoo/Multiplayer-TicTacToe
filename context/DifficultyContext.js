import React, { createContext, useState } from "react";

// Create a context
export const DifficultyContext = createContext();

// Create a provider component
export const DifficultyProvider = ({ children }) => {
  const [selectedDifficulty, setSelectedDifficulty] = useState(null);

  return (
    <DifficultyContext.Provider
      value={{ selectedDifficulty, setSelectedDifficulty }}
    >
      {children}
    </DifficultyContext.Provider>
  );
};
