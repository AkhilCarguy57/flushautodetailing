import Navbar from "@/components/Navbar";
import WhyChooseUs from "@/components/WhyChooseUs";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const WhyUs = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <WhyChooseUs />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default WhyUs;

