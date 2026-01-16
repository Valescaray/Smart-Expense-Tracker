import Header from "../components/landingpage/Header";
import Hero from "../components/landingpage/Hero";
import Features from "../components/landingpage/Features";
import Showcase from "../components/landingpage/Showcase";
import CTA from "../components/landingpage/CTA";
import Footer from "../components/landingpage/Footer";

function LandingPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Features />
      <Showcase />
      <CTA />
      <Footer />
    </div>
  );
}

export default LandingPage;