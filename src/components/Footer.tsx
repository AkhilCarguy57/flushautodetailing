import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card text-card-foreground border-t border-border">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <span className="font-display font-bold text-primary-foreground text-lg">F</span>
              </div>
              <span className="font-display font-bold text-xl">Flush Auto Detailing</span>
            </div>
            <p className="text-muted-foreground mb-6 max-w-md leading-relaxed">
              Premium auto detailing services. Interior detailing, exterior detailing, 
              ceramic coating, paint correction, and more for car owners who demand excellence.
            </p>
            <p className="text-primary font-semibold italic">
              "Your Car. Our Passion."
            </p>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Services</h4>
            <ul className="space-y-3 text-muted-foreground">
              <li><a href="#services" className="hover:text-primary transition-colors">Interior Detailing</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Exterior Detailing</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Ceramic Coating</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Paint Correction</a></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li>
                <a href="tel:+1234567890" className="flex items-center gap-3 hover:text-primary transition-colors">
                  <Phone className="w-5 h-5 text-primary" />
                  (123) 456-7890
                </a>
              </li>
              <li>
                <a href="mailto:info@flushautodetailing.com" className="flex items-center gap-3 hover:text-primary transition-colors">
                  <Mail className="w-5 h-5 text-primary" />
                  info@flushautodetailing.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span>Mobile Detailing Available</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>© {currentYear} Flush Auto Detailing. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
