import { Building2, Home, Lightbulb, Ruler } from 'lucide-react';

const Services = () => {
  const services = [
    {
      number: '01',
      icon: Lightbulb,
      title: 'Project analysis',
      description:
        'Since the 1980s, as the complexity of buildings began to increase, the field of architecture became multi-',
    },
    {
      number: '02',
      icon: Ruler,
      title: 'Functional Spaces',
      description:
        'Through a unique combination of engineering, construction and design disciplines and expertise,',
    },
    {
      number: '03',
      icon: Home,
      title: 'Residence - Condo',
      description:
        'We embrace holistic development and support for employees with the aim of being a first-choice',
    },
    {
      number: '04',
      icon: Building2,
      title: 'Construction',
      description:
        'Urban design draws together the many strands of place-making, environmental stewardship, social',
    },
  ];

  return (
    <section id="services" className="py-24 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-2xl mb-16">
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">Meet w-d-a</p>
          <h2 className="text-4xl md:text-5xl font-serif leading-tight">
            <span className="italic font-playfair">Influential</span>
            <br />
            and Impactful.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <div
              key={service.number}
              className="group space-y-4 p-6 bg-background/50 hover:bg-background transition-all duration-300"
            >
              <div className="flex items-start justify-between">
                <span className="text-4xl font-serif text-muted-foreground/30">{service.number}</span>
                <service.icon className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <h3 className="text-xl font-serif">{service.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
