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

export default function App() {
  // Every Book CTA sets a prefill (doctor / speciality / reason) and scrolls to #appointment via its href.
  const [prefill, setPrefill] = useState(null);
  const onBook = useCallback((p) => setPrefill({ ...p, t: Date.now() }), []);

  return (
    <MotionConfig reducedMotion="user">
      <Navbar onBook={onBook} />
      <main id="main">
        <Hero onBook={onBook} />
        <WhyUs />
        <QuickInfo />
        <Departments onBook={onBook} />
        <Doctors onBook={onBook} />
        <Journey />
        <Insurance />
        <Packages onBook={onBook} />
        <Reviews />
        <FAQ />
        <AppointmentForm prefill={prefill} />
        <Location />
      </main>
      <Footer />
      <MobileBar onBook={onBook} />
    </MotionConfig>
  );
}
