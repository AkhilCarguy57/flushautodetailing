import Navbar from "@/components/Navbar";
import IndustriesSection from "@/components/IndustriesSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const OurWork = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <IndustriesSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default OurWork;

