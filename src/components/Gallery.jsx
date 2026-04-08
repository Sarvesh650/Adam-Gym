import { motion } from 'framer-motion';

const Gallery = () => {
  const images = [
    {
      url: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop",
      title: "Dumbbell Area"
    },
    {
      url: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop",
      title: "Leg Press"
    },
    {
      url: "https://images.unsplash.com/photo-1574673848882-d48322638ce7?q=80&w=1932&auto=format&fit=crop",
      title: "Strength Station"
    },
    {
      url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop",
      title: "Benches"
    },
    {
      url: "https://images.unsplash.com/photo-1623874514711-0f321325f318?q=80&w=2070&auto=format&fit=crop",
      title: "Personal Coaching"
    },
    {
      url: "https://images.unsplash.com/photo-1590239068571-08dc6df2e236?q=80&w=2070&auto=format&fit=crop",
      title: "Locker Rooms"
    }
  ];

  return (
    <section id="gallery" className="py-24 bg-secondary-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black mb-4 uppercase tracking-tighter"
          >
            Our <span className="text-primary italic">Gallery</span>
          </motion.h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6 shrink-0" />
          <p className="text-gray-400 uppercase tracking-widest text-[10px] sm:text-xs font-black">Life inside ADAM Fitness Studio</p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((image, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden group cursor-pointer"
            >
              <img 
                src={image.url} 
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700 brightness-75 group-hover:brightness-100" 
                alt={image.title} 
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black via-black/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <h4 className="text-white text-lg font-black uppercase tracking-widest">{image.title}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
