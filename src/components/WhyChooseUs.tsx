import { Shield, Clock, Award, ThumbsUp, Wrench, Leaf } from "lucide-react";

const reasons = [
  {
    icon: Shield,
    title: "Fully Insured",
    description: "Complete liability coverage for peace of mind on every job.",
  },
  {
    icon: Clock,
    title: "Fast Turnaround",
    description: "Quick scheduling and completion to minimize business disruption.",
  },
  {
    icon: Wrench,
    title: "Professional Equipment",
    description: "Commercial-grade equipment for superior, lasting results.",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly",
    description: "Environmentally safe cleaning solutions and practices.",
  },
  {
    icon: ThumbsUp,
    title: "Guaranteed Results",
    description: "100% satisfaction guarantee on all our services.",
  },
  {
    icon: Award,
    title: "Trusted Partner",
    description: "Preferred vendor for property managers across the region.",
  },
];

const WhyChooseUs = () => {
  return (
    <section id="why-us" className="py-20 lg:py-28 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div>
            <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-4">
              Why Choose Us
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Clean Businesses.<br />
              <span className="text-gradient">Strong Impressions.</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              With years of experience serving commercial properties, we understand what businesses need: 
              reliable, professional cleaning that doesn't disrupt operations. Our team delivers consistent, 
              high-quality results you can count on.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center p-4 bg-card rounded-xl shadow-sm">
                <p className="font-display text-3xl lg:text-4xl font-bold text-primary">500+</p>
                <p className="text-muted-foreground text-sm mt-1">Properties Served</p>
              </div>
              <div className="text-center p-4 bg-card rounded-xl shadow-sm">
                <p className="font-display text-3xl lg:text-4xl font-bold text-primary">10+</p>
                <p className="text-muted-foreground text-sm mt-1">Years Experience</p>
              </div>
              <div className="text-center p-4 bg-card rounded-xl shadow-sm">
                <p className="font-display text-3xl lg:text-4xl font-bold text-primary">100%</p>
                <p className="text-muted-foreground text-sm mt-1">Satisfaction</p>
              </div>
            </div>
          </div>

          {/* Right Grid */}
          <div className="grid sm:grid-cols-2 gap-4 lg:gap-6">
            {reasons.map((reason, index) => (
              <div
                key={reason.title}
                className="group flex items-start gap-4 p-5 bg-card rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-border hover:border-accent/30 animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                  <reason.icon className="w-6 h-6 text-primary group-hover:text-accent transition-colors" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-card-foreground mb-1">
                    {reason.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
