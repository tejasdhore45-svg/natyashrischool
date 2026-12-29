import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import VisionMission from "./components/VisionMission";
import Introduction from "./components/Introduction";
import Guru from "./components/Guru";
import GuruCredentials from "./components/GuruCredentials";
import Teacher from "./components/Teacher";
import Courses from "./components/Courses";
import WhyChoose from "./components/WhyChoose";
import Productions from "./components/Productions";
import Gallery from "./components/Gallery";
import Videos from "./components/Videos";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Locations from "./components/Locations";
import Contact from "./components/Contact";
import OurPromise from "./components/OurPromise";
import Admission from "./components/Admission";
import WhatsAppButton from "./components/WhatsAppButton";
import Chatbot from "./components/Chatbot";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />

      <Hero />

      <main>
        <VisionMission />
        <Introduction />
        <Guru />
        <GuruCredentials />
        <Teacher />
        <Courses />
        <WhyChoose />
        <Productions />
        <Gallery />
        <Videos />
        <Testimonials />
        <FAQ />
        <Locations />
        <Contact />
        <OurPromise />
        <Admission />
        <Footer />
      </main>

      {/* Global Floating Contact Buttons */}
<div className="floating-contact-group">
  <Chatbot />
  <WhatsAppButton />
</div>
</>
  );
}

export default App;