import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CakeGallery from "./components/CakeGallery";
import CakeDetailsModal from "./components/CakeDetailsModal";
import About from "./components/About";
import HowToOrder from "./components/HowToOrder";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

export default function App() {
  const [selectedCake, setSelectedCake] = useState(null);

  return (
    <div className="min-h-screen bg-cream-50">
      <Navbar />
      <main>
        <Hero />
        <CakeGallery onSelectCake={setSelectedCake} />
        <About />
        <HowToOrder />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      {selectedCake && (
        <CakeDetailsModal cake={selectedCake} onClose={() => setSelectedCake(null)} />
      )}
    </div>
  );
}
