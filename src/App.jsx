import HeroSection from "./components/hero/HeroSection"
import Navbar from "./components/navbar/Navbar"
import WhatWeOffer from "./components/whatWeOffer/WhatWeOffer"
import FormContent from "./components/formContent/FormContent"
import Footer from "./components/footer/Footer"
import AboutSection from "./components/aboutSection/AboutSection"
import SmartChoiceSection from "./components/smartChoiceSection/SmartChoiceSection"
import ContactBar from "./components/contactBar/ContactBar"

function App() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <ContactBar/>
      <AboutSection />
      <WhatWeOffer />
      <FormContent />
      <SmartChoiceSection />
      <Footer />
      {/* Baaki components yahaan add karo */}
    </>
  )
}

export default App
