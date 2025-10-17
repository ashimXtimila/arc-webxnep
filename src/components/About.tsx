import aboutImage from '@/assets/about-interior.jpg';

const About = () => {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative group">
            <div className="absolute inset-0 bg-primary/10 rounded-lg translate-x-4 translate-y-4 group-hover:translate-x-6 group-hover:translate-y-6 transition-transform duration-300" />
            <img
              src={aboutImage}
              alt="Interior design"
              className="relative rounded-lg w-full h-[500px] object-cover"
            />
          </div>

          {/* Content */}
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-widest text-muted-foreground">About us</p>
            <h2 className="text-4xl md:text-5xl font-serif leading-tight">
              <span className="italic font-playfair">Influential</span> and Impactful.
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Since the 2025, as the complexity of buildings began to increase, the field of
                architecture became multi-disciplinary with specializations for each project type,
                technological expertise.
              </p>
              <p>
                Hub Construction employs over employees, the majority of whom are based on project
                sites. We embrace holistic development and support for employees with the aim of
                being a first-choice employer within our sectors.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
