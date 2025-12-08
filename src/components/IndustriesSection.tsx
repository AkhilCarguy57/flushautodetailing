import { Store, UtensilsCrossed, Building, Users, Warehouse, MapPin } from "lucide-react";

const industries = [
  { icon: Store, name: "Retail" },
  { icon: UtensilsCrossed, name: "Restaurants" },
  { icon: Building, name: "Offices" },
  { icon: Users, name: "Property Managers" },
  { icon: Warehouse, name: "Warehouses" },
  { icon: MapPin, name: "Multi-Location" },
];

const IndustriesSection = () => {
  return (
    <section id="industries" className="py-20 lg:py-28 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-4">
            Industries We Serve
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Trusted by Businesses<br />Across All Sectors
          </h2>
          <p className="text-primary-foreground/70 text-lg">
            From single storefronts to multi-location enterprises, we provide tailored cleaning solutions for every commercial property type.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
          {industries.map((industry, index) => (
            <div
              key={industry.name}
              className="group flex flex-col items-center justify-center p-6 lg:p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:bg-white/10 hover:border-accent/50 transition-all duration-300 animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-accent/30 transition-all duration-300">
                <industry.icon className="w-8 h-8 text-accent" />
              </div>
              <p className="font-semibold text-center">{industry.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;
