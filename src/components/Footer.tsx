import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
                <span className="font-display font-bold text-accent-foreground text-lg">B</span>
              </div>
              <span className="font-display font-bold text-xl">Bags Commercial</span>
            </div>
            <p className="text-primary-foreground/70 mb-6 max-w-md leading-relaxed">
              Professional commercial exterior cleaning services. Pressure washing, soft washing, 
              window cleaning, and more for businesses that demand excellence.
            </p>
            <p className="text-accent font-semibold italic">
              "Clean That Means Business."
            </p>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Services</h4>
            <ul className="space-y-3 text-primary-foreground/70">
              <li><a href="#services" className="hover:text-accent transition-colors">Pressure Washing</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors">Soft Washing</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors">Window Washing</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors">General Exterior Cleaning</a></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-4 text-primary-foreground/70">
              <li>
                <a href="tel:+1234567890" className="flex items-center gap-3 hover:text-accent transition-colors">
                  <Phone className="w-5 h-5 text-accent" />
                  (123) 456-7890
                </a>
              </li>
              <li>
                <a href="mailto:info@bagscommercial.com" className="flex items-center gap-3 hover:text-accent transition-colors">
                  <Mail className="w-5 h-5 text-accent" />
                  info@bagscommercial.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span>Serving Commercial Properties Nationwide</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/60">
            <p>© {currentYear} Bags Commercial. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
