import { ArrowRight } from 'lucide-react';
import heroImage from '@/assets/hero-architecture.jpg';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Modern architecture"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 lg:px-12 text-center">
        <div className="max-w-5xl mx-auto space-y-8 animate-fade-in">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif leading-tight">
            We are a{' '}
            <span className="italic font-playfair">full-service</span>
            <br />
            architecture studio
          </h1>

          <a
            href="#about"
            className="inline-flex items-center gap-3 text-sm uppercase tracking-widest border border-primary/30 px-8 py-4 rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-300 group"
          >
            <span className="italic lowercase font-serif text-base">Continue</span>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
          <div className="w-px h-20 bg-gradient-to-b from-primary/50 to-transparent" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
