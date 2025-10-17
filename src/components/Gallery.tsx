import gallery1 from '@/assets/gallery-1.jpg';
import gallery2 from '@/assets/gallery-2.jpg';
import gallery3 from '@/assets/gallery-3.jpg';
import gallery4 from '@/assets/gallery-4.jpg';

const Gallery = () => {
  const categories = [
    'Creativity',
    'Influential',
    'Functional',
    'City Marks',
    'Luxury',
    'Renovation',
  ];

  const images = [gallery1, gallery2, gallery3, gallery4];

  return (
    <section className="py-24 md:py-32">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Category Tags */}
        <div className="flex flex-wrap gap-4 justify-center mb-16">
          {categories.map((category) => (
            <button
              key={category}
              className="px-6 py-2 text-sm uppercase tracking-wider border border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
            >
              {category}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative overflow-hidden group cursor-pointer aspect-[3/4]"
            >
              <img
                src={image}
                alt={`Gallery image ${index + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
