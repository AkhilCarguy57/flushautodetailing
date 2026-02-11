import Navbar from "@/components/Navbar";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { Phone, Mail, MapPin } from "lucide-react";

const Contact = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        {/* Contact Section */}
        <section className="py-20 lg:py-28 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              {/* Section Header */}
              <div className="text-center max-w-3xl mx-auto mb-16">
                <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
                  Get In Touch
                </span>
                <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                  Contact Us
                </h2>
                <p className="text-muted-foreground text-lg">
                  Have questions? We'd love to hear from you. Reach out to us using the contact information below.
                </p>
              </div>

              <div className="max-w-5xl mx-auto">
                {/* Contact Info Cards */}
                <div className="grid md:grid-cols-3 gap-6 mb-12">
                  <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <Phone className="w-7 h-7 text-primary" />
                    </div>
                    <h4 className="font-display font-semibold text-lg mb-2">Phone</h4>
                    <a href="tel:+19546293137" className="text-muted-foreground hover:text-primary transition-colors text-base">
                      (954) 629-3137
                    </a>
                  </div>
                  <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <Mail className="w-7 h-7 text-primary" />
                    </div>
                    <h4 className="font-display font-semibold text-lg mb-2">Email</h4>
                    <a href="mailto:flushautodetailing@gmail.com" className="text-muted-foreground hover:text-primary transition-colors text-base break-all">
                      flushautodetailing@gmail.com
                    </a>
                  </div>
                  <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <MapPin className="w-7 h-7 text-primary" />
                    </div>
                    <h4 className="font-display font-semibold text-lg mb-2">Service Area</h4>
                    <p className="text-muted-foreground text-base">
                      Mobile Detailing Available<br />
                      We come to you!
                    </p>
                  </div>
                </div>

                {/* Contact Form */}
                <div className="bg-card border border-border rounded-xl p-8 mb-12">
                  <h3 className="font-display text-2xl font-semibold mb-2">Send us a message</h3>
                  <p className="text-muted-foreground mb-6">
                    Fill out the form below and we'll get back to you shortly.
                  </p>
                  <ContactForm />
                </div>

                {/* Additional Info Section */}
                <div className="bg-card border border-border rounded-xl p-8 text-center">
                  <h3 className="font-display text-2xl font-semibold mb-4">Ready to Get Started?</h3>
                  <p className="text-muted-foreground text-lg mb-6 max-w-2xl mx-auto">
                    Give us a call or send us an email to schedule your appointment. We're here to help make your car look its absolute best.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a 
                      href="tel:+19546293137" 
                      className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                    >
                      <Phone className="w-5 h-5" />
                      Call Now
                    </a>
                    <a 
                      href="mailto:flushautodetailing@gmail.com" 
                      className="inline-flex items-center justify-center gap-2 bg-card border border-border text-foreground px-6 py-3 rounded-lg font-semibold hover:bg-accent transition-colors"
                    >
                      <Mail className="w-5 h-5" />
                      Send Email
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Contact;

