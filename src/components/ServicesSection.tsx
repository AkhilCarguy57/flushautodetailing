import { Droplets, Sparkles, Wind, Building2 } from "lucide-react";

const services = [
  {
    icon: Droplets,
    title: "Pressure Washing",
    description: "Removes oil, stains, gum, dirt, and buildup from parking lots, sidewalks, and building exteriors.",
    features: ["Parking lots", "Sidewalks", "Building exteriors", "Loading docks"],
  },
  {
    icon: Wind,
    title: "Soft Washing",
    description: "Low-pressure, safe cleaning for delicate building surfaces and signage.",
    features: ["Storefronts", "Signage", "Stucco", "Painted surfaces"],
  },
  {
    icon: Sparkles,
    title: "Window Washing",
    description: "Streak-free commercial window cleaning for retail and office buildings.",
    features: ["Interior & exterior", "High-rise capable", "Streak-free", "Safety certified"],
  },
  {
    icon: Building2,
    title: "General Commercial Cleaning",
    description: "Full exterior cleaning programs for restaurants, retail centers, and managed properties.",
    features: ["Scheduled programs", "Multi-location", "Custom plans", "Property management"],
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-4">
            Our Services
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Exterior Cleaning Done Right
          </h2>
          <p className="text-muted-foreground text-lg">
            Comprehensive commercial exterior cleaning solutions tailored to your business needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-card rounded-2xl p-6 lg:p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-border hover:border-accent/30 animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 group-hover:scale-110 transition-all duration-300">
                <service.icon className="w-7 h-7 text-primary group-hover:text-accent transition-colors" />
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
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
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
