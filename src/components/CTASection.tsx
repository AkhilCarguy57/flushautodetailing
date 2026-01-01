import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";

const CTASection = () => {
  return (
    <section id="contact" className="py-20 lg:py-28 bg-secondary/50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
            Ready to Get Started?
          </span>

          {/* Headline */}
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Give Your Car the{" "}
            <span className="text-primary">Shine It Deserves</span>
          </h2>

          {/* Description */}
          <p className="text-muted-foreground text-lg mb-10 max-w-2xl mx-auto">
            Join hundreds of satisfied car owners who trust us with their vehicles. 
            Book your detail today and experience the Flush difference.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button variant="default" size="xl">
              Book Your Detail
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button variant="outline" size="xl">
              <Phone className="w-5 h-5" />
              Call (123) 456-7890
            </Button>
          </div>

          {/* Trust Line */}
          <p className="text-muted-foreground text-sm">
            Mobile service available • Free quotes • Same-day booking
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
