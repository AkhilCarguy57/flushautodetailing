const IndustriesSection = () => {
  // Gallery items with screenshot images
  const galleryItems = [
    { 
      id: 1, 
      src: "/Screenshot 2026-01-04 203543.png",
      alt: "Car detailing work"
    },
    { 
      id: 2, 
      src: "/Screenshot 2026-01-04 203553.png",
      alt: "Car detailing work"
    },
    { 
      id: 3, 
      src: "/Screenshot 2026-01-04 203620.png",
      alt: "Car detailing work"
    },
    { 
      id: 4, 
      src: "/Screenshot 2026-01-04 203633.png",
      alt: "Car detailing work"
    },
    { 
      id: 5, 
      src: "/Screenshot 2026-01-04 203644.png",
      alt: "Car detailing work"
    },
    { 
      id: 6, 
      src: "/Screenshot 2026-01-04 205421.png",
      alt: "Car detailing work"
    },
    { 
      id: 7, 
      src: "/Screenshot 2026-01-04 205435.png",
      alt: "Car detailing work"
    },
    { 
      id: 8, 
      src: "/Screenshot 2026-01-04 205445.png",
      alt: "Car detailing work"
    },
  ];

  return (
    <section id="our-work" className="py-20 lg:py-28 bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
            Our Work
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            A Gallery of Excellence
          </h2>
          <p className="text-muted-foreground text-lg">
            See the transformation. Every vehicle we detail receives meticulous care and attention, resulting in showroom-quality finishes.
          </p>
        </div>

        {/* Photo Gallery - Rectangular Grid Layout */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {galleryItems.map((item, index) => (
            <div
              key={item.id}
              className="aspect-square group relative overflow-hidden rounded-lg bg-gradient-to-br from-primary/10 via-primary/5 to-secondary border border-border/50 hover:border-primary/30 transition-all duration-300 animate-fade-up cursor-pointer"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {/* Image */}
              <img
                src={encodeURI(item.src)}
                alt={item.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                onError={(e) => {
                  // Fallback to placeholder if image fails to load
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const placeholder = target.nextElementSibling as HTMLElement;
                  if (placeholder) placeholder.style.display = 'flex';
                }}
              />
              
              {/* Placeholder fallback - shown if image fails to load */}
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/20 via-transparent to-secondary/30 group-hover:from-primary/30 transition-all duration-300 hidden">
                <div className="text-center p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-2">
                    <svg
                      className="w-6 h-6 text-primary"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <p className="text-xs text-muted-foreground font-medium">Photo {item.id}</p>
                </div>
              </div>
              
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Ready to see your car in our gallery?
          </p>
          <p className="text-sm text-muted-foreground/80">
            Book your appointment today and experience the Flush difference.
          </p>
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;
