import { Shield, Clock, Award, ThumbsUp, Wrench, Leaf } from "lucide-react";

const reasons = [
  {
    icon: Shield,
    title: "Fully Insured",
    description: "Complete liability coverage for peace of mind on every detail.",
  },
  {
    icon: Clock,
    title: "Mobile Service",
    description: "We come to your home or office at your convenience.",
  },
  {
    icon: Wrench,
    title: "Pro Equipment",
    description: "Premium products and professional-grade tools only.",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly",
    description: "Waterless and low-water detailing options available.",
  },
  {
    icon: ThumbsUp,
    title: "Guaranteed",
    description: "100% satisfaction guarantee on all our services.",
  },
  {
    icon: Award,
    title: "Certified",
    description: "Trained and certified detailing professionals.",
  },
];

const WhyChooseUs = () => {
  return (
    <section id="why-us" className="py-20 lg:py-28 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div>
            <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
              Why Choose Us
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Your Car Deserves<br />
              <span className="text-primary">The Best Care.</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              We're passionate about cars and it shows in every detail we perform. 
              Our team uses only premium products and proven techniques to deliver 
              results that exceed expectations.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center p-4 bg-card rounded-xl shadow-sm">
                <p className="font-display text-3xl lg:text-4xl font-bold text-primary">1K+</p>
                <p className="text-muted-foreground text-sm mt-1">Cars Detailed</p>
              </div>
              <div className="text-center p-4 bg-card rounded-xl shadow-sm">
                <p className="font-display text-3xl lg:text-4xl font-bold text-primary">5+</p>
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
                className="group flex items-start gap-4 p-5 bg-card rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-border hover:border-primary/30 animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <reason.icon className="w-6 h-6 text-primary" />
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
