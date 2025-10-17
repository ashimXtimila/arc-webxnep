import { Mail, MapPin, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const Contact = () => {
  return (
    <section id="contact" className="py-24 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">
                Get in touch
              </p>
              <h2 className="text-4xl md:text-5xl font-serif leading-tight mb-6">
                Let's Create
                <br />
                <span className="italic font-playfair">Something Amazing</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                We'd love to hear about your project and discuss how we can help bring your
                architectural vision to life.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-primary mt-1" />
                <div>
                  <h3 className="font-medium mb-1">Visit Us</h3>
                  <p className="text-sm text-muted-foreground">
                    Bhaktapur
                    <br />
                    Nepal
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-primary mt-1" />
                <div>
                  <h3 className="font-medium mb-1">Call Us</h3>
                  <p className="text-sm text-muted-foreground">123456789</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-primary mt-1" />
                <div>
                  <h3 className="font-medium mb-1">Email Us</h3>
                  <p className="text-sm text-muted-foreground">info@webxnep.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="bg-background p-8 rounded-lg">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <Input placeholder="Name" className="bg-secondary/50" />
                <Input placeholder="Email" type="email" className="bg-secondary/50" />
              </div>
              <Input placeholder="Subject" className="bg-secondary/50" />
              <Textarea
                placeholder="Message"
                className="bg-secondary/50 min-h-[150px]"
              />
              <Button className="w-full">Send Message</Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
