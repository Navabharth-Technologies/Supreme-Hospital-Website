import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import QuickInfo from "./components/QuickInfo.jsx";
import Departments from "./components/Departments.jsx";
import Doctors from "./components/Doctors.jsx";
import WhyUs from "./components/WhyUs.jsx";
import Journey from "./components/Journey.jsx";
import Insurance from "./components/Insurance.jsx";
import Packages from "./components/Packages.jsx";
import Reviews from "./components/Reviews.jsx";
import FAQ from "./components/FAQ.jsx";
import AppointmentForm from "./components/AppointmentForm.jsx";
import Location from "./components/Location.jsx";
import Footer from "./components/Footer.jsx";
import MobileBar from "./components/MobileBar.jsx";
import LoadingScreen from "./components/LoadingScreen.jsx";
import { Reveal } from "./components/ui.jsx";

export default function App() {
  const [prefill, setPrefill] = useState(null);
  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const [applicationReady, setApplicationReady] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);
  const [splashVisible, setSplashVisible] = useState(true);
  const pageRef = useRef(null);
  const readyToExit = applicationReady && introComplete;

  useEffect(() => {
    let active = true;
    const markReady = () => {
      document.fonts.ready.then(() => {
        if (active) setApplicationReady(true);
      });
    };

    if (document.readyState === "complete") {
      markReady();
    } else {
      window.addEventListener("load", markReady, { once: true });
    }

    return () => {
      active = false;
      window.removeEventListener("load", markReady);
    };
  }, []);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return undefined;

    page.inert = splashVisible;
    if (splashVisible) page.setAttribute("aria-hidden", "true");
    else page.removeAttribute("aria-hidden");

    return () => {
      page.inert = false;
      page.removeAttribute("aria-hidden");
    };
  }, [splashVisible]);

  useEffect(() => {
    if (!splashVisible) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [splashVisible]);

  const onBook = useCallback((p) => {
    setPrefill({ ...p, t: Date.now() });
    setAppointmentOpen(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence onExitComplete={() => setSplashVisible(false)}>
        {!readyToExit && splashVisible && (
          <LoadingScreen key="loading-screen" onIntroComplete={() => setIntroComplete(true)} />
        )}
      </AnimatePresence>
      <div ref={pageRef}>
        <Navbar onBook={onBook} />
        <main id="main">
          <Hero onBook={onBook} revealed={!splashVisible} />
          <Reveal><WhyUs /></Reveal>
          <Reveal><QuickInfo /></Reveal>
          <Reveal><Departments onBook={onBook} /></Reveal>
          <Reveal><Doctors onBook={onBook} /></Reveal>
          <Reveal><Journey /></Reveal>
          <Reveal><Insurance /></Reveal>
          <Reveal><Packages onBook={onBook} /></Reveal>
          <Reveal><Reviews /></Reveal>
          <Reveal><FAQ /></Reveal>
          <AppointmentForm prefill={prefill} open={appointmentOpen} onClose={() => setAppointmentOpen(false)} />
          <Reveal><Location /></Reveal>
        </main>
        <Reveal><Footer onBook={onBook} /></Reveal>
        <MobileBar onBook={onBook} />
      </div>
    </MotionConfig>
  );
}
