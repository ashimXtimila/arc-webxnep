import historicBuilding from '@/assets/historic-building.jpg';

const Features = () => {
  const leftFeatures = [
    'Structural Design',
    'Residential Space',
    'City Planning',
    'Interior Design',
    'Functional Kitchens',
  ];

  const rightFeatures = [
    'Landscape Architecture',
    'Renovation',
    'Site Planning',
    'Project Analysis',
    'Construction Plan',
  ];

  return (
    <section className="py-24 md:py-32">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">
                2. privacy
              </p>
              <h2 className="text-4xl md:text-5xl font-serif leading-tight mb-6">
                Historic
                <br />
                <span className="italic font-playfair">City Marks.</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Since the 2025, as the complexity of buildings began to increase, the field of
                architecture became multi-disciplinary with specializations for each Through a
                unique combination of engineering,
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                {leftFeatures.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-3 text-sm hover:text-primary transition-colors cursor-pointer"
                  >
                    <div className="w-1 h-1 bg-primary rounded-full" />
                    {feature}
                  </div>
                ))}
              </div>
              <div className="space-y-3">
                {rightFeatures.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-3 text-sm hover:text-primary transition-colors cursor-pointer"
                  >
                    <div className="w-1 h-1 bg-primary rounded-full" />
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="absolute inset-0 bg-primary/10 rounded-lg -translate-x-4 -translate-y-4" />
            <img
              src={historicBuilding}
              alt="Historic building"
              className="relative rounded-lg w-full h-[600px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
