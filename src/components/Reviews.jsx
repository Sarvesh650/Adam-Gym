import { motion } from 'framer-motion';
import { Star, MessageSquareQuote, Quote } from 'lucide-react';

const ReviewCard = ({ name, role, content, rating, index }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    viewport={{ once: true }}
    className="bg-[#121212] p-8 rounded-[40px] border border-white/5 relative group hover:border-primary/20 transition-all duration-300"
  >
    <div className="absolute top-8 right-8 text-primary/10 group-hover:text-primary/20 transition-colors">
      <Quote className="w-16 h-16 transform rotate-180" />
    </div>
    
    <div className="flex gap-1 mb-6">
      {[...Array(5)].map((_, i) => (
        <Star 
          key={i} 
          className={`w-4 h-4 ${i < rating ? 'fill-primary text-primary' : 'text-gray-600'}`} 
        />
      ))}
    </div>
    
    <p className="text-gray-300 text-lg md:text-xl font-medium mb-8 leading-relaxed italic relative z-10">
      "{content}"
    </p>
    
    <div className="flex items-center gap-4 border-t border-white/10 pt-6">
      <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center font-black text-primary">
        {name[0]}
      </div>
      <div>
        <h4 className="font-bold text-white uppercase tracking-tighter">{name}</h4>
        <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">{role}</p>
      </div>
    </div>
  </motion.div>
);

const Reviews = () => {
  const reviews = [
    {
      name: "Saran Kumar",
      role: "Regular Member",
      content: "Very peaceful place and friendly trainers. They guide you every single day with proper form and motivation.",
      rating: 5
    },
    {
      name: "Abinesh M",
      role: "Athlete",
      content: "Worth more than gyms costing 2k–3k. The equipment is top-notch and the environment is very clean.",
      rating: 5
    },
    {
      name: "Vijay Singh",
      role: "Fitness Enthusiast",
      content: "Clean and motivating environment. The trainers are highly supportive and know exactly how to manage progress.",
      rating: 5
    }
  ];

  return (
    <section id="reviews" className="py-24 bg-black relative overflow-hidden">
      {/* Background element */}
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-8">
          <div className="text-left">
            <motion.h2 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black mb-4 uppercase tracking-tighter leading-none"
            >
              Member <span className="text-primary italic">Stories</span>
            </motion.h2>
            <p className="text-gray-400 uppercase tracking-widest text-[10px] sm:text-xs font-black">Hear what our champions say</p>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 bg-white/5 border border-white/10 px-8 py-4 rounded-3xl"
          >
            <div className="text-3xl font-black text-white">4.9/5</div>
            <div className="h-10 w-[1px] bg-white/10"></div>
            <div className="flex flex-col">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-primary text-primary" />
                ))}
              </div>
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">Based on 22 reviews</span>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <ReviewCard key={i} {...review} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
