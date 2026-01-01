import { Car, Truck, Bike, Bus, CarFront, Sailboat } from "lucide-react";

const vehicles = [
  { icon: Car, name: "Sedans" },
  { icon: CarFront, name: "SUVs" },
  { icon: Truck, name: "Trucks" },
  { icon: Bus, name: "Vans" },
  { icon: Bike, name: "Motorcycles" },
  { icon: Sailboat, name: "Boats" },
];

const IndustriesSection = () => {
  return (
    <section id="vehicles" className="py-20 lg:py-28 bg-card text-card-foreground relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
            Vehicles We Detail
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            We Detail All<br />Types of Vehicles
          </h2>
          <p className="text-muted-foreground text-lg">
            From daily drivers to luxury vehicles, motorcycles to boats – we have the expertise to make any vehicle shine.
          </p>
        </div>

        {/* Vehicles Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
          {vehicles.map((vehicle, index) => (
            <div
              key={vehicle.name}
              className="group flex flex-col items-center justify-center p-6 lg:p-8 bg-secondary/50 backdrop-blur-sm rounded-2xl border border-border hover:bg-secondary hover:border-primary/30 transition-all duration-300 animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                <vehicle.icon className="w-8 h-8 text-primary" />
              </div>
              <p className="font-semibold text-center">{vehicle.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;
