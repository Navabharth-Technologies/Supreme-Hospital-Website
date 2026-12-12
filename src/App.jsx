import { useCallback, useState } from "react";
import { MotionConfig } from "framer-motion";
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
import { Reveal } from "./components/ui.jsx";

export default function App() {
  const [prefill, setPrefill] = useState(null);
  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const onBook = useCallback((p) => {
    setPrefill({ ...p, t: Date.now() });
    setAppointmentOpen(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Navbar onBook={onBook} />
      <main id="main">
        <Hero onBook={onBook} />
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
    </MotionConfig>
  );
}
