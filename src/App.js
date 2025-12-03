import React, { useState, useEffect } from "react";
import "./App.css";
import { motion, AnimatePresence } from "framer-motion";

export default function App() {
  const [userGuess, setUserGuess] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [finalNumber, setFinalNumber] = useState(null);
  const funnySteps = [
    "Calculating the number...",
    "Accessing the Matrix...",
    "Overclocking your CPU...",
    "Searching the Deep Web...",
    "Calling your math teacher...",
    "Hacking NASA...",
    "Googling random numbers...",
    "Asking ChatGPT for spoilers...",
    "Almost there...",
  ];

  const [currentStep, setCurrentStep] = useState("");

  useEffect(() => {
    if (isLoading) {
      let step = 0;
      const interval = setInterval(() => {
        setCurrentStep(funnySteps[step]);
        step++;
        if (step === funnySteps.length) clearInterval(interval);
      }, 500);

      setTimeout(() => {
        clearInterval(interval);
        setFinalNumber(userGuess || Math.floor(Math.random() * 100));
        setIsLoading(false);
      }, funnySteps.length * 500 + 700);
    }
  }, [isLoading]);

  const handleGuess = () => {
    if (!userGuess.trim()) return;
    setIsLoading(true);
    setFinalNumber(null);
    setCurrentStep(funnySteps[0]);
  };

  return (
    <div className="app-container">
      <motion.div
        className="card"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="title">🔮 Guess the Number</h1>
        <p className="subtitle">Enter a number and let the magic begin!</p>

        {!isLoading && finalNumber === null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="input-area"
          >
            <input
              className="input-box"
              type="number"
              placeholder="Enter your number..."
              value={userGuess}
              onChange={(e) => setUserGuess(e.target.value)}
            />
            <button className="btn" onClick={handleGuess}>
              Reveal
            </button>
          </motion.div>
        )}

        {isLoading && (
          <div className="loading-box">
            <div className="spinner"></div>
            <p className="loading-text">{currentStep}</p>
          </div>
        )}

        <AnimatePresence>
          {!isLoading && finalNumber !== null && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.4 }}
              className="result-box"
            >
              <h2 className="result-number">✨ Your Number is: {finalNumber}</h2>
              <button
                className="btn reset"
                onClick={() => {
                  setUserGuess("");
                  setFinalNumber(null);
                }}
              >
                Try Again
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}