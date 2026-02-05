import { Sparkles, Shield, Droplets, Car } from "lucide-react";

const services = [
  {
    icon: Sparkles,
    title: "Interior Detailing",
    description: "Deep cleaning of seats, carpets, dashboard, and all interior surfaces for a showroom finish.",
    features: ["Comprehensive interior vacuum", "Interior surface sanitization", "Interior window cleaning", "Door jam cleaning", "Interior carpet shampoo"],
  },
  {
    icon: Droplets,
    title: "Exterior Detailing",
    description: "Complete exterior wash, clay bar treatment, polish, and wax for lasting protection.",
    features: ["Premium hand wash and dry", "Tire shine and dress", "Spray seal wax and protectant", "Exterior window polish"],
  },
  {
    icon: Shield,
    title: "Premium Upgrades",
    description: "Professional-grade ceramic coating for long-lasting paint protection and hydrophobic finish.",
    features: ["Per hair removal", "Exterior trim restoration", "Scratch removal", "Headlight restoration", "Carpet extraction"],
  },
  {
    icon: Car,
    title: "Signature Shine Restoration Package",
    description: "Clay bar removes microscopic grit, making a smooth canvas. The paste wax gives a rich wet-look shine. Premium protection that lasts up to 6 months.",
    features: ["Clay bar", "Hand applied premium carnauba paste wax"],
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
            Our Services
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Premium Detailing Services
          </h2>
          <p className="text-muted-foreground text-lg">
            Comprehensive auto detailing solutions to keep your vehicle looking its absolute best.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-card rounded-2xl p-6 lg:p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-border hover:border-primary/30 animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                <service.icon className="w-7 h-7 text-primary" />
              </div>

              {/* Title */}
              <h3 className="font-display text-xl font-bold text-card-foreground mb-3">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-muted-foreground mb-5 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
