import { useRef, useState } from "react";
import { motion } from "framer-motion";
import "./loading-screen.css";

export default function LoadingScreen({ onIntroComplete }) {
  const completed = useRef(false);
  const [splitStarted, setSplitStarted] = useState(false);
  const beginSplit = () => setSplitStarted(true);
  const finishSplit = () => {
    if (!splitStarted) return;
    if (completed.current) return;
    completed.current = true;
    onIntroComplete();
  };

  return (
    <motion.div
      className="loading-screen"
      role="status"
      aria-label="Preparing your healthcare experience"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.65, ease: "easeInOut" }}
    >
      <div className="loading-screen__panels" aria-hidden="true">
        <motion.div
          className="loading-screen__panel loading-screen__panel--left"
          initial={{ x: "0%" }}
          animate={{ x: splitStarted ? "-100%" : "0%" }}
          transition={{ duration: 0.75, ease: [0.7, 0, 0.3, 1] }}
        />
        <motion.div
          className="loading-screen__panel loading-screen__panel--right"
          initial={{ x: "0%" }}
          animate={{ x: splitStarted ? "100%" : "0%" }}
          transition={{ duration: 0.75, ease: [0.7, 0, 0.3, 1] }}
          onAnimationComplete={finishSplit}
        />
      </div>
      <motion.div
        className="loading-screen__light"
        aria-hidden="true"
        animate={{ opacity: splitStarted ? 0 : 1 }}
        transition={{ duration: 0.2 }}
      />
      <motion.div
        className="loading-screen__particles"
        aria-hidden="true"
        animate={{ opacity: splitStarted ? 0 : 1 }}
        transition={{ duration: 0.2 }}
      >
        <span />
        <span />
        <span />
        <span />
        <span />
      </motion.div>

      <div className="loading-screen__content">
        <motion.div
          className="loading-screen__orbit"
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 1, 1, 0, 0] }}
          transition={{
            duration: 8,
            times: [0, 0.12, 0.375, 0.42, 0.625, 0.66, 1],
            ease: "easeInOut",
          }}
        >
          <span className="loading-screen__ring loading-screen__ring--outer" />
          <span className="loading-screen__ring loading-screen__ring--middle" />
          <span className="loading-screen__ring loading-screen__ring--inner" />
          <motion.div
            className="loading-screen__emblem"
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 3, ease: [0.2, 0.75, 0.25, 1] }}
          >
            <img
              src={`${import.meta.env.BASE_URL}supreme-hospital-emblem.png`}
              alt="Supreme Hospital emblem"
              className="loading-screen__emblem-image"
            />
          </motion.div>
        </motion.div>

        <div className="loading-screen__wordmark-position">
          <motion.div
            className="loading-screen__wordmark"
            aria-label="Supreme Multi Speciality Hospital. Caring lives."
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{
              opacity: [0, 0, 1, 1, 1, 1, 0],
              scale: [0.92, 0.92, 1, 1, 1.25, 1.25, 1.25],
              y: ["0vh", "0vh", "0vh", "0vh", "-18vh", "-18vh", "-18vh"],
            }}
            transition={{
              duration: 10.4,
              times: [0, 0.2885, 0.3231, 0.4808, 0.7692, 0.9615, 1],
              ease: "easeInOut",
            }}
            onAnimationComplete={beginSplit}
          >
            <span className="loading-screen__supreme" aria-hidden="true">SUPREME</span>
            <span className="loading-screen__hospital-name" aria-hidden="true">Multi Speciality Hospital</span>
            <span className="loading-screen__tagline" aria-hidden="true">Caring lives</span>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="loading-screen__progress"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0, 1, 1, 1, 0] }}
        transition={{
          duration: 10.4,
          times: [0, 0.2885, 0.3231, 0.4808, 0.9615, 1],
          ease: "easeInOut",
        }}
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0, 1] }}
          transition={{ duration: 3.36, times: [0, 0.89, 1], ease: "easeOut" }}
        >
          Preparing Your Healthcare Experience...
        </motion.p>
        <div className="loading-screen__track">
          <span />
        </div>
      </motion.div>
    </motion.div>
  );
}
